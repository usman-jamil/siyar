# Deploying to Azure

The site is served at `https://siyar.logfn.io` from the `siyar/` folder of an existing Azure Storage static website, through an existing Azure Front Door profile. Both also serve `logfn.io` and `geo.logfn.io`. This guide adds a domain, a route, two DNS records and a deploy identity. It creates no storage account and no Front Door profile.

```text
tag prod-*  ->  GitHub Actions  ->  $web/siyar/  ->  Front Door route (origin path /siyar)  ->  siyar.logfn.io
```

**This repository is public, and so are its workflow logs.** Never commit the real names or IDs of Azure resources. They go into GitHub as secrets (step 5).

The commands follow the setup of `geo.logfn.io`. They have not been run for this site yet, so check each result. Run them in one shell, after `az login` and `gh auth login`.

## 0. Names

```bash
SUBSCRIPTION_ID="<subscription id>"
RG="<resource group>"
STORAGE="<storage account>"
AFD_PROFILE="<Front Door profile>"
AFD_ENDPOINT="<Front Door endpoint>"
ORIGIN_GROUP="<origin group that points at the storage website>"
SITE_HOST="siyar.logfn.io"
GITHUB_REPO="usman-jamil/siyar"

az account set --subscription "$SUBSCRIPTION_ID"
echo "$RG / $STORAGE / $AFD_PROFILE / $AFD_ENDPOINT / $ORIGIN_GROUP"   # none may be empty
```

## 1. First: protect `siyar/` from the logfn.io deploy

The `logn` repository deletes every file in `$web` that is not its own, except `geo/`. Until that changes, **its next deploy deletes this whole site**. In `logn/.github/workflows/deploy-site.yml`, change

```bash
grep -v '^geo/' all.txt | sort > remote.txt || true
```

to

```bash
grep -vE '^(geo|siyar)/' all.txt | sort > remote.txt || true
```

and push it before the first deploy here. The `geo.logfn.io` workflow only deletes inside `geo/` and needs no change.

## 2. Front Door: domain and route

```bash
az afd custom-domain create --resource-group "$RG" --profile-name "$AFD_PROFILE" \
  --custom-domain-name siyar --host-name "$SITE_HOST" \
  --certificate-type ManagedCertificate --minimum-tls-version TLS12

# The token for the TXT record in step 3
az afd custom-domain show --resource-group "$RG" --profile-name "$AFD_PROFILE" \
  --custom-domain-name siyar --query "validationProperties.validationToken" -o tsv

DOMAIN_ID=$(az afd custom-domain show --resource-group "$RG" --profile-name "$AFD_PROFILE" \
  --custom-domain-name siyar --query id -o tsv)

az afd route create --resource-group "$RG" --profile-name "$AFD_PROFILE" --endpoint-name "$AFD_ENDPOINT" \
  --route-name siyar --origin-group "$ORIGIN_GROUP" --origin-path /siyar \
  --formatted-custom-domains "[{id:$DOMAIN_ID}]" --link-to-default-domain Disabled \
  --supported-protocols "[Http,Https]" --https-redirect Enabled --forwarding-protocol HttpsOnly \
  --patterns-to-match "[/*]" --enabled-state Enabled \
  --cache-configuration "{query-string-caching-behavior:IgnoreQueryString,compression-settings:{is-compression-enabled:true,content-types-to-compress:[text/html,text/css,application/javascript,text/javascript,application/json,image/svg+xml]}}"
```

- The origin must be the storage account's **static website** endpoint (`<account>.z<N>.web.core.windows.net`). The plain blob endpoint does not turn `/stories/al-khansa/` into its `index.html`.
- `--link-to-default-domain Disabled` is needed because another route already answers on the endpoint's own host name.

## 3. DNS

```bash
az afd endpoint show --resource-group "$RG" --profile-name "$AFD_PROFILE" \
  --endpoint-name "$AFD_ENDPOINT" --query hostName -o tsv
```

| Type  | Name             | Content                                 | Proxy        |
| ----- | ---------------- | --------------------------------------- | ------------ |
| TXT   | `_dnsauth.siyar` | the validation token from step 2        |              |
| CNAME | `siyar`          | the endpoint host name, `….azurefd.net` | **DNS only** |

Keep the TXT record. Front Door uses it to renew the certificate. Wait for `Approved`:

```bash
az afd custom-domain show --resource-group "$RG" --profile-name "$AFD_PROFILE" --custom-domain-name siyar \
  --query "{host:hostName, validation:domainValidationState, provisioning:provisioningState}" -o table
```

## 4. A deploy identity for this repository

GitHub signs in with OpenID Connect, so no password or storage key is stored. This repository gets its own identity, which can only change blobs under `siyar/` and purge the cache.

### GitHub environment, limited to `prod-*` tags

```bash
gh api -X PUT "repos/${GITHUB_REPO}/environments/production" \
  -F "deployment_branch_policy[protected_branches]=false" \
  -F "deployment_branch_policy[custom_branch_policies]=true"
gh api -X POST "repos/${GITHUB_REPO}/environments/production/deployment-branch-policies" \
  -f name='prod-*' -f type=tag
```

### App registration and trust

```bash
# Newer repositories use a subject that includes IDs, so read the prefix from GitHub.
SUB_PREFIX=$(gh api "repos/${GITHUB_REPO}/actions/oidc/customization/sub" --jq '.sub_claim_prefix // empty')
SUB_PREFIX=${SUB_PREFIX:-repo:${GITHUB_REPO}}

APP_ID=$(az ad app create --display-name "github-siyar-deploy" --query appId -o tsv)
az ad sp create --id "$APP_ID"
az ad app federated-credential create --id "$APP_ID" --parameters "{
  \"name\": \"github-production\",
  \"issuer\": \"https://token.actions.githubusercontent.com\",
  \"subject\": \"${SUB_PREFIX}:environment:production\",
  \"audiences\": [\"api://AzureADTokenExchange\"]
}"
```

If the sign-in fails with `AADSTS700213`, the log shows the subject GitHub sent. Make the credential's subject match it exactly.

### Storage: the `siyar/` folder only

```bash
STORAGE_ID=$(az storage account show --name "$STORAGE" --resource-group "$RG" --query id -o tsv)

cat > condition.txt <<'EOF'
(
 (
  !(ActionMatches{'Microsoft.Storage/storageAccounts/blobServices/containers/blobs/read'} AND NOT SubOperationMatches{'Blob.List'})
  AND
  !(ActionMatches{'Microsoft.Storage/storageAccounts/blobServices/containers/blobs/write'})
  AND
  !(ActionMatches{'Microsoft.Storage/storageAccounts/blobServices/containers/blobs/add/action'})
  AND
  !(ActionMatches{'Microsoft.Storage/storageAccounts/blobServices/containers/blobs/delete'})
 )
 OR
 (
  @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:name] StringEquals '$web'
  AND
  @Resource[Microsoft.Storage/storageAccounts/blobServices/containers/blobs:path] StringStartsWith 'siyar/'
 )
)
EOF

az role assignment create --assignee "$APP_ID" --role "Storage Blob Data Contributor" \
  --scope "${STORAGE_ID}/blobServices/default/containers/\$web" \
  --condition "$(cat condition.txt)" --condition-version "2.0"
rm condition.txt
```

### Front Door: purge only

The custom role `Front Door Cache Purger` was made for `geo.logfn.io` on the same profile. Reuse it:

```bash
AFD_ID=$(az afd profile show --resource-group "$RG" --profile-name "$AFD_PROFILE" --query id -o tsv)
az role definition list --name "Front Door Cache Purger" --scope "$AFD_ID" -o table   # must list one role
az role assignment create --assignee "$APP_ID" --role "Front Door Cache Purger" --scope "$AFD_ID"
```

## 5. GitHub secrets and the switch

```bash
gh secret set AZURE_CLIENT_ID          --repo "$GITHUB_REPO" --env production --body "$APP_ID"
gh secret set AZURE_TENANT_ID          --repo "$GITHUB_REPO" --env production --body "$(az account show --query tenantId -o tsv)"
gh secret set AZURE_SUBSCRIPTION_ID    --repo "$GITHUB_REPO" --env production --body "$SUBSCRIPTION_ID"
gh secret set AZURE_STORAGE_ACCOUNT    --repo "$GITHUB_REPO" --env production --body "$STORAGE"
gh secret set AZURE_RESOURCE_GROUP     --repo "$GITHUB_REPO" --env production --body "$RG"
gh secret set AZURE_FRONTDOOR_PROFILE  --repo "$GITHUB_REPO" --env production --body "$AFD_PROFILE"
gh secret set AZURE_FRONTDOOR_ENDPOINT --repo "$GITHUB_REPO" --env production --body "$AFD_ENDPOINT"
```

Last, once step 1 is live, switch deploys on. Until then a tag only checks and builds:

```bash
gh variable set DEPLOY_ENABLED --repo "$GITHUB_REPO" --body "true"
```

In the repository settings, also protect `main` and `prod-*` tags with rulesets, and require approval for workflows from outside contributors.

## 6. Release

```bash
git tag prod-0.1 && git push origin prod-0.1
```

Use a new name each time. To run a release again, open Actions, choose **Deploy site**, then **Run workflow** with the tag.

Then check `/`, `/en/`, `/stories/al-khansa/` and a story address without its last slash, and that `logfn.io` and `geo.logfn.io` still work.

| Files                      | Cached for | Why                                         |
| -------------------------- | ---------- | ------------------------------------------- |
| `assets/`                  | 1 year     | Names change with the content               |
| `media/`                   | 1 day      | Large, and keep their name when re-recorded |
| Pages, sitemap, robots.txt | 5 minutes  | Fixed names                                 |

Every deploy purges the Front Door cache for `siyar.logfn.io`. A visitor's own browser can keep an old recording for up to a day.

## Known limit

**A wrong address shows the logfn.io error page, not this site's `404.html`.** The storage account has one error page for all its websites.
