# Part 2: Cloudflare

Cloudflare runs the DNS of `logfn.io`. It has two jobs here:

| Section                                                  | What it sets up                                        | Status                     |
| -------------------------------------------------------- | ------------------------------------------------------ | -------------------------- |
| [A. The address of the site](#a-the-address-of-the-site) | Two DNS records                                        | Done                       |
| [B. The like button](#b-the-like-button)                 | One Worker and one D1 database at `siyar-api.logfn.io` | Set up on 30 December 2026 |

# A. The address of the site

## 1. Add the records

In the Cloudflare dashboard, open **logfn.io → DNS → Records → Add record**, twice. The contents come from [part 1, step 6](azure-setup.md#6-values-for-the-dns-records).

| Type  | Name             | Content                               | Proxy status              | TTL  |
| ----- | ---------------- | ------------------------------------- | ------------------------- | ---- |
| CNAME | `siyar`          | the endpoint address, `….azurefd.net` | **DNS only** (grey cloud) | Auto |
| TXT   | `_dnsauth.siyar` | the validation code                   |                           | Auto |

- Type only the short name. Cloudflare adds `.logfn.io` itself.
- **The orange cloud must be off.** With the proxy on, Front Door cannot confirm the domain or issue its certificate.
- Leave the records of `logfn.io`, `www` and `geo` as they are.
- Keep the TXT record afterwards. Front Door may need it to renew the certificate.

## 2. Check the records

```bash
dig +short CNAME siyar.logfn.io
```

```bash
dig +short TXT _dnsauth.siyar.logfn.io
```

They must print the two values you entered. If nothing appears, wait a few minutes.

## 3. Wait for Azure

```bash
az afd custom-domain show --resource-group "$RG" --profile-name "$AFD_PROFILE" --custom-domain-name siyar \
  --query "{host:hostName, validation:domainValidationState, provisioning:provisioningState}" -o table
```

Repeat it until `validation` is `Approved`. This usually takes from a few minutes to an hour.

Until the first release, `https://siyar.logfn.io` shows an error or the `logfn.io` page. That is expected, because the folder is still empty.

For a first setup, go on with [part 3](github-setup.md) and come back to section B later. The site works without it.

# B. The like button

A visitor can like a story, and take the like back. The number is shown beside the button and on the story's card, but only when it is above 0.

```text
Browser --https://siyar.logfn.io------> Azure Front Door --> Azure Storage   (the site, static)
Browser --https://siyar-api.logfn.io--> Worker ------------> D1 database     (the likes)
```

The site itself stays on Azure. If the Worker is down or not released yet, the pages still work and only the like button and the counts are missing.

**What is stored:** one table with one row per story: its slug and its number of likes. Urdu and English share one number. Nothing about a visitor is stored: no name, no address, no identifier. Which stories a visitor liked is kept only in their own browser.

**What it costs:** nothing on the Workers Free plan. Its limits on 30 December 2026:

| Limit                 | Free, per day | What uses it                                    |
| --------------------- | ------------- | ----------------------------------------------- |
| Requests to Workers   | 100,000       | Opening the site, each like and unlike          |
| Database rows read    | 5 million     | One per story each time all the counts are read |
| Database rows written | 100,000       | Each like and unlike                            |

**The 100,000 requests belong to the whole Cloudflare account.** They are shared with every other Worker in it, such as `geo-api.logfn.io`. When they are used up, all of these Workers stop until midnight UTC. A busy day on one site can therefore switch off the other site's Worker.

**This repository is public, and so are its workflow logs.** Never commit the account ID, the database ID or the API token.

You need Node 24 and the GitHub CLI, signed in. Run `source deploy/names.env` first, from the top folder of the repository.

## 1. Create the database

Sign in. This opens the browser:

```bash
npx wrangler@4 login
```

Create it:

```bash
npx wrangler@4 d1 create siyar
```

- It prints a `database_id`. Keep it for step 3.
- If Wrangler offers to add the database to a configuration file, answer **no**. The committed file will hold a placeholder.
- Do not create a table by hand. The release will do it from the files in `apps/api/migrations/`.

Check it. The list must contain `siyar`:

```bash
npx wrangler@4 d1 list
```

## 2. Create an API token for GitHub

GitHub uses it to publish the Worker.

1. In the Cloudflare dashboard, open **Manage account → Account API tokens → Create Token**. If your account does not show that page, use **My Profile → API Tokens**.
2. Start from the **Edit Cloudflare Workers** template.
3. Add one permission: **Account → D1 → Edit**. The template does not include it, and the release needs it to create the table.
4. Limit the token to your account and to the zone `logfn.io`.
5. Name it `github-siyar-deploy`, create it and copy it. It is shown only once.

Do not reuse the token of another repository. A token of its own can be withdrawn alone.

The **account ID** is on the overview page of `logfn.io` in the dashboard, or in the output of:

```bash
npx wrangler@4 whoami
```

## 3. Save the secrets in GitHub

They go into the `production` environment from [part 3, step 2](github-setup.md#2-create-the-production-environment), which only `prod-*` tags can use. Each command asks for its value, so that it does not stay in the history of your terminal.

The token from step 2:

```bash
gh secret set CLOUDFLARE_API_TOKEN --repo "$GITHUB_REPO" --env production
```

The account ID from step 2:

```bash
gh secret set CLOUDFLARE_ACCOUNT_ID --repo "$GITHUB_REPO" --env production
```

The `database_id` from step 1:

```bash
gh secret set D1_DATABASE_ID --repo "$GITHUB_REPO" --env production
```

The two IDs are not passwords. They are secrets so that GitHub hides them in the public logs.

Check it. The list must now also have these three names:

```bash
gh secret list --repo "$GITHUB_REPO" --env production
```

## 4. First release of the Worker

Switch it on:

```bash
gh variable set DEPLOY_API_ENABLED --repo "$GITHUB_REPO" --body "true"
```

Then publish a release as in [part 3, step 6](github-setup.md#6-release). The same tag publishes the site and the Worker. The workflow **Deploy API** tests the Worker, creates or updates the table, and publishes it.

- **Do not add a DNS record for `siyar-api`.** The Worker has a custom domain, so Cloudflare creates the record and the certificate itself. It refuses if a CNAME with that name already exists.
- The records of section A stay as they are, with the orange cloud off.
- The limit on likes from one address is part of the Worker's configuration. It needs no setting in the dashboard. It slows down abuse but cannot count exactly.

## 5. Check it

The counts, as JSON:

```bash
curl -s https://siyar-api.logfn.io/api/likes
```

Before the first like, this prints `{}`.

Only the site may read the answer in a browser. The first command must print an `access-control-allow-origin` line and the second must print nothing:

```bash
curl -s -o /dev/null -D - https://siyar-api.logfn.io/api/likes -H "Origin: https://siyar.logfn.io" | grep -i access-control-allow-origin
```

```bash
curl -s -o /dev/null -D - https://siyar-api.logfn.io/api/likes -H "Origin: https://example.com" | grep -i access-control-allow-origin
```

Then like a story on the site, reload the page, and look for the number beside the button and on the home page.

The limit is 60 likes and unlikes a minute from one internet address. It is in `apps/api/wrangler.toml`.

## Trying it on your computer

This needs no account and touches nothing online. It runs the Worker at `http://localhost:8787` with a local database:

```bash
npx nx dev api
```

In a second terminal, start the site. In development it uses the local Worker:

```bash
npm run dev
```

`npm run preview` uses the real address and is refused there, so it shows no like button.

## Looking after it

The table is `story_likes`, with the columns `slug` and `likes`. It is created by `apps/api/migrations/0001_story_likes.sql`.

See the numbers:

```bash
npx wrangler@4 d1 execute siyar --remote --command "SELECT slug, likes FROM story_likes ORDER BY likes DESC"
```

Correct one story after abuse:

```bash
npx wrangler@4 d1 execute siyar --remote --command "UPDATE story_likes SET likes = 0 WHERE slug = 'al-khansa'"
```

Save a copy. Keep it outside the repository:

```bash
npx wrangler@4 d1 export siyar --remote --output ../siyar-likes.sql
```

Cloudflare can also return the database to any minute of the last 7 days on the free plan ([Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/)).

Requests and errors are in the dashboard under **Workers & Pages → the Worker → Metrics**.

To stop publishing the Worker, set `DEPLOY_API_ENABLED` to `false`. The version that is online keeps running.

## If something goes wrong

| Problem                                                     | What to do                                                                                           |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| The deploy job is skipped                                   | `DEPLOY_API_ENABLED` is not `true`, or the run was not started from a `prod-*` tag                   |
| The step that creates the table is refused                  | The token has no **D1 → Edit** permission (step 2)                                                   |
| The step that publishes the Worker is refused at the domain | The token is not allowed to change the zone `logfn.io`, or a record named `siyar-api` already exists |
| "Database could not be found"                               | `D1_DATABASE_ID` is wrong. Compare it with `npx wrangler@4 d1 list`                                  |
| Error 1027                                                  | The account has used its requests for the day. They return at midnight UTC                           |
