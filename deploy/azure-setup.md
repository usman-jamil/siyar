# Part 1: Azure

Adds a domain and a route to the existing Front Door profile, and an identity that GitHub uses to publish. Start with "Every time you open a new terminal" in [README.md](README.md).

The commands follow the working setup of `geo.logfn.io`. They have not been run for this site yet, so compare each result with what the step says. Run each command once. A `create` command that reports that the item exists can be skipped.

## 1. Look before you start

```bash
az afd route list --resource-group "$RG" --profile-name "$AFD_PROFILE" --endpoint-name "$AFD_ENDPOINT" --query "[].{name:name, folder:originPath, patterns:patternsToMatch[0]}" -o table
```

This must list the routes of the other sites and none named `siyar`.

```bash
az afd origin list --resource-group "$RG" --profile-name "$AFD_PROFILE" --origin-group-name "$ORIGIN_GROUP" --query "[].{host:hostName, header:originHostHeader}" -o table
```

Both columns must show the **static website** address, `<account>.z<N>.web.core.windows.net`. The plain blob address would not turn `/stories/al-khansa/` into its `index.html`.

## 2. Add the domain

```bash
az afd custom-domain create --resource-group "$RG" --profile-name "$AFD_PROFILE" \
  --custom-domain-name siyar --host-name "$SITE_HOST" \
  --certificate-type ManagedCertificate --minimum-tls-version TLS12
```

Azure creates and renews the certificate once the DNS records of part 2 exist.

## 3. Add the route

The route sends `siyar.logfn.io` to the same storage website, but inside the `siyar/` folder.

```bash
DOMAIN_ID=$(az afd custom-domain show --resource-group "$RG" --profile-name "$AFD_PROFILE" \
  --custom-domain-name siyar --query id -o tsv)
echo "$DOMAIN_ID"
```

This must print a long path that ends in `/siyar`.

```bash
az afd route create --resource-group "$RG" --profile-name "$AFD_PROFILE" --endpoint-name "$AFD_ENDPOINT" \
  --route-name siyar --origin-group "$ORIGIN_GROUP" --origin-path /siyar \
  --formatted-custom-domains "[{id:$DOMAIN_ID}]" --link-to-default-domain Disabled \
  --supported-protocols "[Http,Https]" --https-redirect Enabled --forwarding-protocol HttpsOnly \
  --patterns-to-match "[/*]" --enabled-state Enabled \
  --cache-configuration "{query-string-caching-behavior:IgnoreQueryString,compression-settings:{is-compression-enabled:true,content-types-to-compress:[text/html,text/css,application/javascript,text/javascript,application/json,image/svg+xml]}}"
```

`--link-to-default-domain Disabled` matters: the `logfn.io` route already answers on the endpoint's own address.

## 4. Create the deploy identity

GitHub signs in with a short-lived token (OpenID Connect), so no password or storage key exists. This repository gets its own identity, separate from the other two sites.

```bash
APP_ID=$(az ad app create --display-name "$APP_NAME" --query appId -o tsv)
az ad sp create --id "$APP_ID" --query id -o tsv
```

Run this only once: a second run can make a second identity.

Now trust tokens from this repository's `production` environment, and nothing else. GitHub decides the first part of the subject, so read it from there:

```bash
SUB_PREFIX=$(gh api "repos/${GITHUB_REPO}/actions/oidc/customization/sub" --jq '.sub_claim_prefix // empty')
SUBJECT="${SUB_PREFIX:-repo:${GITHUB_REPO}}:environment:production"
echo "$SUBJECT"
```

It must start with `repo:` and end with `:environment:production`.

```bash
az ad app federated-credential create --id "$APP_ID" --parameters "{
  \"name\": \"github-production\",
  \"issuer\": \"https://token.actions.githubusercontent.com\",
  \"subject\": \"${SUBJECT}\",
  \"audiences\": [\"api://AzureADTokenExchange\"]
}"
```

## 5. Give the identity its permissions

Load the IDs. These lines also work later, in a new terminal:

```bash
APP_ID=$(az ad app list --display-name "$APP_NAME" --query "[0].appId" -o tsv)
SP_ID=$(az ad sp show --id "$APP_ID" --query id -o tsv)
STORAGE_ID=$(az storage account show --name "$STORAGE" --resource-group "$RG" --query id -o tsv)
AFD_ID=$(az afd profile show --resource-group "$RG" --profile-name "$AFD_PROFILE" --query id -o tsv)
echo "$APP_ID / $SP_ID / $STORAGE_ID / $AFD_ID"
```

None of the four may be empty.

### Storage: only the `siyar/` folder

The condition allows reading, writing and deleting only where the path starts with `siyar/`. Listing file names stays open, because the workflow lists its folder to find old files.

```bash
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
```

```bash
az role assignment create --assignee-object-id "$SP_ID" --assignee-principal-type ServicePrincipal \
  --role "Storage Blob Data Contributor" \
  --scope "${STORAGE_ID}/blobServices/default/containers/\$web" \
  --condition "$(cat condition.txt)" --condition-version "2.0"
```

### Front Door: only clearing the cache

The role `Front Door Cache Purger` was made for `geo.logfn.io` on this same profile. It cannot change any route. This must list it:

```bash
az role definition list --name "Front Door Cache Purger" --scope "$AFD_ID" --query "[].{name:roleName, actions:permissions[0].actions}" -o json
```

```bash
az role assignment create --assignee-object-id "$SP_ID" --assignee-principal-type ServicePrincipal \
  --role "Front Door Cache Purger" --scope "$AFD_ID"
```

### Check both

```bash
az role assignment list --assignee "$APP_ID" --all --query "[].{role:roleDefinitionName, scope:scope, condition:condition}" -o json
```

There must be exactly two. The storage one must end in `/containers/$web` and its condition must contain `siyar/`. **If the condition is empty, stop and delete that assignment**: without it the identity could change the other two sites.

Remove the scratch file:

```bash
rm condition.txt
```

## 6. Values for the DNS records

```bash
az afd endpoint show --resource-group "$RG" --profile-name "$AFD_PROFILE" --endpoint-name "$AFD_ENDPOINT" --query hostName -o tsv
```

```bash
az afd custom-domain show --resource-group "$RG" --profile-name "$AFD_PROFILE" --custom-domain-name siyar --query "validationProperties.validationToken" -o tsv
```

The first is the CNAME content, the second is the TXT content. The code expires after about a week. Go on with [part 2](cloudflare-setup.md).

## If something goes wrong

| Problem                                           | What to do                                                                                                                                                     |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Property id '' ... is invalid`                   | A variable is empty. Load the names again, see [README.md](README.md)                                                                                          |
| `AuthorizationFailed`                             | The wrong account or subscription is selected. Check `az account show`                                                                                         |
| Role assignment says the principal does not exist | Azure is still spreading the new identity. Wait a minute and repeat                                                                                            |
| The validation code expired                       | `az afd custom-domain regenerate-validation-token --resource-group "$RG" --profile-name "$AFD_PROFILE" --custom-domain-name siyar`, then update the TXT record |

## Undo

This removes only what this guide added. The files in `siyar/` stay in storage.

```bash
az afd route delete --resource-group "$RG" --profile-name "$AFD_PROFILE" --endpoint-name "$AFD_ENDPOINT" --route-name siyar
```

```bash
az afd custom-domain delete --resource-group "$RG" --profile-name "$AFD_PROFILE" --custom-domain-name siyar
```

```bash
az ad app delete --id "$(az ad app list --display-name "$APP_NAME" --query "[0].appId" -o tsv)"
```

Then delete the two DNS records in Cloudflare.
