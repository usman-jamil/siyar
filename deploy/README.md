# Putting the site online

One-time setup for `https://siyar.logfn.io`. Do the parts in this order.

| Part | Guide                                      | Where            | What it sets up                                           |
| ---- | ------------------------------------------ | ---------------- | --------------------------------------------------------- |
| 1    | [azure-setup.md](azure-setup.md)           | Terminal         | Domain, route, deploy identity and its permissions        |
| 2    | [cloudflare-setup.md](cloudflare-setup.md) | Cloudflare       | Two DNS records. Later, the Worker and database for likes |
| 3    | [github-setup.md](github-setup.md)         | Terminal, GitHub | Environment, secrets, protection, first release           |

```text
tag prod-*  ->  GitHub Actions  ->  siyar/ folder in Azure Storage  ->  Azure Front Door  ->  siyar.logfn.io
```

The storage account and the Front Door profile already exist and also serve `logfn.io` and `geo.logfn.io`. Nothing here changes those two sites.

**Decide the name first.** Changing `siyar.logfn.io` later means a new domain, certificate and DNS records.

## Before you start

You need the Azure CLI and the GitHub CLI, signed in to the accounts that own the resources:

```bash
az login
```

```bash
gh auth status
```

The commands read their names from `deploy/names.env`, which Git ignores. If you do not have that file yet, copy the example and fill it in:

```bash
cp -n deploy/names.env.example deploy/names.env
```

**This repository is public, and so are its workflow logs.** Never commit real Azure names, IDs or validation codes.

## Every time you open a new terminal

Run these from the top folder of the repository. Every later command depends on them.

```bash
source deploy/names.env
```

```bash
az account set --subscription "$SUBSCRIPTION_ID"
```

```bash
echo "$RG / $STORAGE / $AFD_PROFILE / $AFD_ENDPOINT / $ORIGIN_GROUP / $SITE_HOST / $GITHUB_REPO / $APP_NAME"
```

The last one must print eight values with none empty.

## Already done

- `logn/.github/workflows/deploy-site.yml` skips `siyar/` in its clean-up step (27 December 2026). Without that, each deploy of `logfn.io` would delete this site. If the folder is ever renamed, change that line first.
- `.github/workflows/deploy-site.yml` builds and publishes this site. Until part 3 is finished, a release tag only checks and builds.
