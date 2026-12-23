# Hosting: GitHub Pages behind Cloudflare

GitHub Pages builds and serves the files; Cloudflare sits in front of the domain (DNS, proxy, TLS). GitHub Pages can't set response headers or redirects, so everything below is configured in the Cloudflare dashboard for `zawoznoclegi.net`. None of it is in the repo, and none of it has been applied yet.

State on 2026-12-22, from outside:

| Check | Now | After the steps |
| --- | --- | --- |
| `curl -I http://zawoznoclegi.net/pl/` | `200` (no redirect) | `301` to `https://…` |
| `strict-transport-security` | missing | `max-age=31536000` |
| `content-security-policy`, `x-content-type-options`, `referrer-policy`, `permissions-policy` | missing | set |
| `cache-control` on `/_next/static/…` | `max-age=14400` (4 h) | 1 year |
| `cache-control` on photos | `max-age=14400` (4 h) | 30 days |
| `https://www.zawoznoclegi.net/` | no DNS record | `301` to `https://zawoznoclegi.net/` |

Do the steps in this order. Each ends with a check.

## 1. SSL mode: Full

**SSL/TLS → Overview → Configure → Full.**

Not *Full (strict)*: GitHub Pages answers for this domain with its `*.github.io` certificate (checked 2026-12-22), and strict mode would reject it with error 526, taking the site down. Not *Flexible*: then Cloudflare talks to GitHub unencrypted.

Check: the site still loads.

## 2. Always Use HTTPS

**SSL/TLS → Edge Certificates → Always Use HTTPS: On.**

Check: `curl -I http://zawoznoclegi.net/pl/` shows `301` and `location: https://zawoznoclegi.net/pl/`.

## 3. HSTS

Same page, **HTTP Strict Transport Security (HSTS) → Enable HSTS**:

- Max Age: **1 month** at first; after a week without problems, **12 months**.
- Apply HSTS policy to subdomains (includeSubDomains): **on** only if every DNS record in Cloudflare that a browser can open serves HTTPS. Today that's just the bare domain and, after step 6, `www`. Leave it **off** if unsure.
- Preload: **off**. It is hard to undo.
- No-Sniff header: may stay off; step 4 sends it.

HSTS tells browsers to never use plain HTTP for the domain for the whole max-age. Only turn it on once step 2 works.

Check: `curl -sI https://zawoznoclegi.net/pl/ | grep -i strict` shows the header.

## 4. Security headers

**Rules → Overview → Create rule → Response Header Transform Rule** (older dashboards: *Rules → Transform Rules → Modify Response Header*).

- Name: `Security headers`
- If incoming requests match: **All incoming requests**
- Then, for each header below: **Set static**, header name, value.

| Header | Value |
| --- | --- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com; font-src 'self'; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` |
| `X-Frame-Options` | `DENY` |

The Content-Security-Policy was tested against the built site with Google Analytics on: the pages, the gallery, the cookie banner and analytics after "accept" ran without a single violation. It allows only the site itself and Google Analytics. `'unsafe-inline'` is needed because Next.js puts small inline scripts in every static page. Cloudflare's own e-mail protection script comes from the site's address, so it is covered.

**When something new is added to the site** (a booking widget, a YouTube video, a map, Cloudflare Web Analytics or Zaraz), its address must be added to the policy, or the browser blocks it. The console then says "Refused to load…".

Check: open the site with the browser console open, accept cookies, click through a few pages: no "Refused to" messages. `curl -sI https://zawoznoclegi.net/pl/` lists all five headers.

## 5. Cache rules

**Caching → Cache Rules → Create rule**, two rules:

**Build files** (names contain a content hash, so they never change):

- If: URI Path → starts with → `/_next/static/`
- Cache eligibility: **Eligible for cache**
- Edge TTL: **Ignore cache-control header and use this TTL → 1 year**
- Browser TTL: **Override origin and use this TTL → 1 year**

**Photos:**

- If: URI Path → starts with → `/_img/`, **Or** URI Path → starts with → `/photos/`
- Cache eligibility: **Eligible for cache**
- Edge TTL: **Ignore cache-control header and use this TTL → 1 month**
- Browser TTL: **Override origin and use this TTL → 1 month**

Leave HTML alone: GitHub sends `max-age=600`, so a deploy reaches visitors within 10 minutes.

A photo replaced under the **same file name** may show the old version for up to a month to returning visitors. Give a replaced photo a new name, or after the deploy use **Caching → Configuration → Purge Cache → Custom purge** with its URL (that clears Cloudflare, not visitors' browsers).

Check: `curl -sI https://zawoznoclegi.net/_next/static/…` (any file from the page source) shows `cache-control: max-age=31536000`, and on the second request `cf-cache-status: HIT`.

## 6. www → bare domain

1. **DNS → Records → Add record:** type `CNAME`, name `www`, target `zawoznoclegi.net`, proxy status **Proxied** (orange cloud).
2. **Rules → Overview → Create rule → Redirect Rule**, from the template **"Redirect from WWW to root"**, or by hand:
   - If: Hostname equals `www.zawoznoclegi.net`
   - Then: Dynamic, expression `concat("https://zawoznoclegi.net", http.request.uri.path)`, status **301**, preserve query string **on**.

Check: `curl -I https://www.zawoznoclegi.net/pl/contact/` shows `301` and `location: https://zawoznoclegi.net/pl/contact/`.

## Leave as it is

- **Managed robots.txt** (Security → Bots): Cloudflare puts its own rules in front of the site's `robots.txt`. They block AI *training* crawlers but not search engines or assistants fetching a page for a user. Google indexing is unaffected.
- **E-mail address obfuscation** (Scrape Shield): rewrites `mailto:` links and restores them with a small script. Checked on the live site: links work and the page logs no errors.

## Afterwards

- Run the Pulse check again.
- Test a few pages on [securityheaders.com](https://securityheaders.com) and [PageSpeed Insights](https://pagespeed.web.dev).

## Option: Cloudflare Pages instead of GitHub Pages

Cloudflare Pages (or Workers static assets) reads `_headers` and `_redirects` files from the build. Headers, cache rules and redirects would then live in the repo and be reviewed like code, instead of in the dashboard. It would also allow 301s for changed URLs (for example Polish slugs), which GitHub Pages can't do. It's a deploy change, not needed for anything above.
