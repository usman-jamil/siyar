# Part 3: GitHub

Start with "Every time you open a new terminal" in [README.md](README.md).

## 1. Push the repository

**This makes everything in it public**, including the draft stories, their `review_notes`, and the email address on each commit.

```bash
git push -u origin main
```

The **CI** workflow then checks the project. It publishes nothing.

## 2. Create the `production` environment

It holds the secrets, and only tags named `prod-*` can use it.

```bash
gh api -X PUT "repos/${GITHUB_REPO}/environments/production" \
  -F "deployment_branch_policy[protected_branches]=false" \
  -F "deployment_branch_policy[custom_branch_policies]=true"
```

```bash
gh api -X POST "repos/${GITHUB_REPO}/environments/production/deployment-branch-policies" \
  -f name='prod-*' -f type=tag
```

Check it. This must print only `prod-* tag`:

```bash
gh api "repos/${GITHUB_REPO}/environments/production/deployment-branch-policies" --jq '.branch_policies[] | "\(.name) \(.type)"'
```

## 3. Save the secrets

None of these is a password. They are secrets so that GitHub hides them in the public logs.

```bash
APP_ID=$(az ad app list --display-name "$APP_NAME" --query "[0].appId" -o tsv)
TENANT_ID=$(az account show --query tenantId -o tsv)
echo "$APP_ID / $TENANT_ID"
```

Neither may be empty.

```bash
gh secret set AZURE_CLIENT_ID          --repo "$GITHUB_REPO" --env production --body "$APP_ID"
gh secret set AZURE_TENANT_ID          --repo "$GITHUB_REPO" --env production --body "$TENANT_ID"
gh secret set AZURE_SUBSCRIPTION_ID    --repo "$GITHUB_REPO" --env production --body "$SUBSCRIPTION_ID"
gh secret set AZURE_STORAGE_ACCOUNT    --repo "$GITHUB_REPO" --env production --body "$STORAGE"
gh secret set AZURE_RESOURCE_GROUP     --repo "$GITHUB_REPO" --env production --body "$RG"
gh secret set AZURE_FRONTDOOR_PROFILE  --repo "$GITHUB_REPO" --env production --body "$AFD_PROFILE"
gh secret set AZURE_FRONTDOOR_ENDPOINT --repo "$GITHUB_REPO" --env production --body "$AFD_ENDPOINT"
```

This must list seven names:

```bash
gh secret list --repo "$GITHUB_REPO" --env production
```

## 4. Protect the repository

In the repository's **Settings**:

1. **Rules → Rulesets → New branch ruleset:** target `main`. Block force pushes and restrict deletions.
2. **Rules → Rulesets → New tag ruleset:** target `prod-*`. Restrict creations, updates and deletions, and add yourself (Repository admin) to the bypass list. Otherwise you cannot create a release tag either.
3. **Actions → General → Fork pull request workflows:** require approval for all outside collaborators.
4. **Actions → General → Workflow permissions:** read repository contents only.

## 5. Switch releases on

Do this when parts 1 and 2 are finished and the stories are proofread.

```bash
gh variable set DEPLOY_ENABLED --repo "$GITHUB_REPO" --body "true"
```

To switch them off again, set it to `false`.

## 6. Release

**This publishes the site.** Commit and push first, then use a new tag name each time:

```bash
git tag prod-0.1
```

```bash
git push origin prod-0.1
```

Watch it under **Actions → Deploy site**. To run a release again, choose **Run workflow** there and select the tag.

## 7. Check the site

```bash
for p in / /en/ /stories/al-khansa/ /en/stories/al-khansa/ /sitemap.xml; do curl -s -o /dev/null -w "%{http_code} $p\n" "https://${SITE_HOST}$p"; done
```

All must be `200`. The other sites must still work too:

```bash
for h in logfn.io geo.logfn.io; do curl -s -o /dev/null -w "%{http_code} $h\n" "https://$h/"; done
```

Then open the site in a browser, in both languages, and also try a story address without its last slash.

## How files are cached

| Files                      | Cached for | Why                                         |
| -------------------------- | ---------- | ------------------------------------------- |
| `assets/`                  | 1 year     | Names change with the content               |
| `media/` (recordings)      | 1 day      | Large, and keep their name when re-recorded |
| Pages, sitemap, robots.txt | 5 minutes  | Fixed names                                 |

Every release clears the Front Door cache for `siyar.logfn.io`. A visitor's own browser can keep an old recording for up to a day.

## If something goes wrong

| Problem                                            | What to do                                                                                                                              |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| The deploy job is skipped                          | `DEPLOY_ENABLED` is not `true`, or the run was not started from a `prod-*` tag                                                          |
| `AADSTS700213: No matching federated identity`     | The log shows the subject GitHub sent. The one from [part 1, step 4](azure-setup.md#4-create-the-deploy-identity) must match it exactly |
| Upload refused (`AuthorizationPermissionMismatch`) | New permissions can take several minutes. Run it again, then check part 1, step 5                                                       |
| The cache step is refused                          | The log names the missing action. Check the `Front Door Cache Purger` assignment                                                        |
| A wrong address shows the `logfn.io` page          | Known limit. The storage account has one error page for all its websites, so our `404.html` is not used                                 |
