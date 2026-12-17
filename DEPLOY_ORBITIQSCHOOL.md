# Deploying the school on orbitiqschool.org

This sets up a separate Vercel project that serves only the school at
`https://orbitiqschool.org`. It uses the same GitHub repository as
orbitiqlabs.space, so every push to `main` updates both sites.

## How the school-only behaviour works

`src/server.ts` checks the domain of every request. When the domain is listed
in the `SCHOOL_HOSTS` environment variable:

- `orbitiqschool.org/` redirects to `orbitiqschool.org/school`.
- Every company page (`/research`, `/publications`, …) also redirects to `/school`,
  so visitors never land on the OrbitIQ Labs company site.
- `/sitemap.xml` and `/llms.txt` list only school pages, on the new domain.

`VITE_SCHOOL_ORIGIN` sets the domain used in canonical links and social-share
images, so Google indexes `orbitiqschool.org` and not `orbitiqlabs.space`.

Neither variable is set on the existing orbitiqlabs.space project, so that site
is unchanged.

---

## Step 1 · Buy the domain

Buy `orbitiqschool.org` from any registrar (GoDaddy, Namecheap, Cloudflare,
Hostinger, …). Keep the registrar's login handy; you'll edit DNS there in step 5.

## Step 2 · Create the new Vercel project

1. Go to <https://vercel.com/new> while logged in as `nihalshettyit-4680`.
2. Under **Import Git Repository**, pick `Nihal4055/orbitiq-labs-website`
   and click **Import**.
3. **Project Name:** `orbitiq-school`.
4. **Framework Preset:** leave as detected (or **Other**). Don't override build
   settings. `vercel.json` already sets `bun install` and `bun run build`.
5. **Root Directory:** leave as `./`.
6. Open **Environment Variables** and add these two (environment: *Production*,
   and also *Preview* if you want preview links to behave the same):

   | Name | Value |
   | --- | --- |
   | `SCHOOL_HOSTS` | `orbitiqschool.org,www.orbitiqschool.org` |
   | `VITE_SCHOOL_ORIGIN` | `https://orbitiqschool.org` |

7. Click **Deploy** and wait for **Ready** (about 1–2 minutes).

The temporary `orbitiq-school-xxxx.vercel.app` URL will show the full company
site, because that domain isn't in `SCHOOL_HOSTS`. That's expected. The school-only
behaviour starts once the real domain is connected.

## Step 3 · Add the domain to the project

1. Open the new project → **Settings** → **Domains**.
2. Type `orbitiqschool.org` and click **Add**.
3. Vercel will offer to add `www.orbitiqschool.org` and redirect it. Accept it, with
   `www` redirecting to `orbitiqschool.org`.
4. Vercel now shows the DNS records it needs, marked **Invalid Configuration**
   until step 4 is done. Keep this page open.

## Step 4 · Point DNS at Vercel

Use **one** of these two options.

**Option A: keep your registrar's DNS (simplest)**

In the registrar's DNS settings for `orbitiqschool.org`:

1. Delete any existing `A` record for `@` and any `CNAME` for `www`
   (registrars often add "parking" records).
2. Add the records exactly as the Vercel Domains page shows them. Normally:

   | Type | Name / Host | Value | TTL |
   | --- | --- | --- | --- |
   | A | `@` | the IP Vercel shows (commonly `76.76.21.21`) | Automatic / 3600 |
   | CNAME | `www` | the target Vercel shows (e.g. `cname.vercel-dns.com`) | Automatic / 3600 |

   Always copy the values from your Vercel page, since they can differ per project.

**Option B: let Vercel manage DNS**

On the Vercel Domains page, choose *Nameservers* and copy Vercel's nameservers
(`ns1.vercel-dns.com`, `ns2.vercel-dns.com`) into the registrar's *Nameservers*
setting. Email records (MX) must then be added in Vercel's DNS instead.

## Step 5 · Wait for verification and HTTPS

DNS usually updates within 5–30 minutes, and occasionally up to 48 hours. Refresh the
Vercel Domains page until both domains show a blue tick / **Valid Configuration**.
Vercel issues the SSL certificate automatically.

## Step 6 · Check that it works

Open these in a private/incognito window:

| URL | Expected |
| --- | --- |
| `https://orbitiqschool.org` | redirects to `https://orbitiqschool.org/school` |
| `https://www.orbitiqschool.org` | redirects to `https://orbitiqschool.org/school` |
| `https://orbitiqschool.org/research` | redirects to `/school` (company page hidden) |
| `https://orbitiqschool.org/school/admissions` | admissions page, ₹4,999 / ₹14,999 |
| `https://orbitiqschool.org/sitemap.xml` | XML list of `orbitiqschool.org/school/...` pages |
| `https://www.orbitiqlabs.space` | the company site, unchanged |

If the root doesn't redirect, check that `SCHOOL_HOSTS` is spelled exactly as above
with no spaces or `https://`, then **Deployments → ⋯ → Redeploy** (env variables only
apply to new deployments).

## Step 7 · Google and social

1. Add `orbitiqschool.org` as a **Domain property** in
   [Google Search Console](https://search.google.com/search-console) (verify with the
   TXT record it gives you, added at your DNS provider).
2. **Sitemaps** → submit `https://orbitiqschool.org/sitemap.xml`.
3. Update the website link on Instagram, LinkedIn and Google Business Profile to
   `https://orbitiqschool.org`.
4. Optional: to send people who still visit `orbitiqlabs.space/school` to the new
   domain, tell me and I'll add a redirect on the company project. Wait until the
   new domain is verified and indexed before doing that.

## Step 8 · Stop unrelated builds (optional)

All projects rebuild on every push, including pushes that only touch
`Bhandary-Builders/`. To skip those, set this in each school/company project:
**Settings → Git → Ignored Build Step → Custom**:

```
git diff HEAD^ HEAD --quiet -- . ':(exclude)Bhandary-Builders'
```

(The command exits 0, meaning "skip", when nothing outside `Bhandary-Builders/` changed.)

## Notes

- Page addresses stay under `/school` (e.g. `orbitiqschool.org/school/academics`).
  Moving them to the root (`orbitiqschool.org/academics`) means rewriting every
  internal link, so treat it as a separate project.
- Your Vercel account already has two projects deploying this repo
  (`orbitiq-labs-website` and `orbitiq-labs-website-mhyg`). Only the one attached to
  `www.orbitiqlabs.space` is needed. The other can be deleted to halve build usage.
