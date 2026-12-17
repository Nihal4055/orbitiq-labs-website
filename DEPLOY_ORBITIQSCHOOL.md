# Serving the school on orbitiqschool.org

The same build serves both sites. The code decides by domain:

| Visitor opens | Shows |
| --- | --- |
| `orbitiqschool.org/` | school home page (the page at orbitiqlabs.space/school) |
| `orbitiqschool.org/academics` | school academics (orbitiqlabs.space/school/academics) |
| `orbitiqschool.org/programmes/<slug>` | that programme page |
| `orbitiqschool.org/school/...` (old links) | 301 redirect to the same page without `/school` |
| `www.orbitiqschool.org/...` | 301 redirect to `orbitiqschool.org/...` |
| `www.orbitiqlabs.space/...` | the company site and `/school`, unchanged |

How it works (no settings needed):

- `src/lib/schoolHost.ts` lists the school domains and maps `/x` ↔ `/school/x`.
- `src/router.tsx` turns that mapping on when the request is for `orbitiqschool.org`,
  so pages render from `/school` routes and every link is written without `/school`.
- `src/server.ts` handles the old-link and `www` redirects and serves a school-only
  `sitemap.xml`, `robots.txt` and `llms.txt` with clean URLs.
- Canonical and share links on that domain point to `https://orbitiqschool.org/...`.

To add another domain later (e.g. a preview URL), set `VITE_SCHOOL_HOSTS` to a
comma-separated list in Vercel and redeploy.

---

## Step 1 · Add the domain in Vercel

Recommended: add it to the **existing** project that already serves
`www.orbitiqlabs.space`. One build then serves both domains.

1. Vercel → project **orbitiq-labs-website-mhyg** (the one showing
   `www.orbitiqlabs.space` under Domains) → **Settings → Domains**.
2. Enter `orbitiqschool.org` → **Add**. Choose the option to also add
   `www.orbitiqschool.org` **redirecting to** `orbitiqschool.org`.
3. Vercel marks both as **Invalid Configuration** and shows the DNS records it needs.
   Keep this page open.

(A separate Vercel project for the school also works: import the same repo, leave
all settings at their defaults, and add the domain there. No environment variables
are needed either way.)

## Step 2 · Point the domain at Vercel in Hostinger

In Hostinger's "How do you want to import your website?" wizard, don't pick any option;
skip/close it. Hosting stays on Vercel, and Hostinger only holds the domain.

1. hPanel → **Domains** → `orbitiqschool.org` → **DNS / Nameservers** → **DNS records**.
2. Delete Hostinger's website records: the `A` record for `@`, any `AAAA` for `@`, and
   the `CNAME` for `www`. Leave `MX` and `TXT` records (email) alone.
3. Add the records shown on the Vercel Domains page, usually:

   | Type | Name | Points to | TTL |
   | --- | --- | --- | --- |
   | A | `@` | IP shown by Vercel (commonly `76.76.21.21`) | default |
   | CNAME | `www` | value shown by Vercel (e.g. `cname.vercel-dns.com`) | default |

4. If CAA records exist, one must allow `letsencrypt.org` (for HTTPS). No CAA
   records at all is fine.

Keep Hostinger's nameservers; only edit the records.

## Step 3 · Wait for verification

Refresh the Vercel Domains page until both domains show **Valid Configuration**
(usually 5–30 minutes, occasionally a few hours). HTTPS is issued automatically.

## Step 4 · Check

In a private window:

- `https://orbitiqschool.org` shows the school home page, and the address bar stays `/`.
- Click Academics: the address becomes `orbitiqschool.org/academics`.
- `https://orbitiqschool.org/school/admissions` redirects to `/admissions`.
- `https://www.orbitiqschool.org` redirects to `https://orbitiqschool.org`.
- `https://orbitiqschool.org/sitemap.xml` lists `https://orbitiqschool.org/...` pages.
- `https://www.orbitiqlabs.space` is still the company site.

## Step 5 · Google and social

1. Google Search Console → add **Domain property** `orbitiqschool.org` → verify with
   the TXT record it gives (add it in Hostinger DNS).
2. Submit the sitemap `https://orbitiqschool.org/sitemap.xml`.
3. Update the website link on Instagram, LinkedIn and Google Business Profile.

## Optional follow-ups

- Redirect `www.orbitiqlabs.space/school/...` to `orbitiqschool.org/...` once the new
  domain is live, so there's one public address for the school.
- All projects rebuild on every push, even Bhandary-only pushes. To skip those:
  Settings → Git → Ignored Build Step → Custom:
  `git diff HEAD^ HEAD --quiet -- . ':(exclude)Bhandary-Builders'`
- Your account has two projects building this repo (`orbitiq-labs-website` and
  `orbitiq-labs-website-mhyg`). Only the one with the domains is needed.
