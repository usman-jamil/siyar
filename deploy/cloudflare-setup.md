# Part 2: Cloudflare

Cloudflare runs the DNS of `logfn.io`. This site needs two records there and nothing else: no Worker, no database, no API token.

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

Go on with [part 3](github-setup.md).
