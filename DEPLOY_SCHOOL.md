# Deploying the school on its own domain

The school lives under `/school` in the same project as the OrbitIQ Labs company site. You do not need to split the code. You deploy **the same repository twice**: once as the company site, once as the school site. The school project is told its domain, and on that domain everything outside `/school` redirects into the school.

## 1. Create the school project (Vercel)

1. In Vercel, choose **Add New → Project** and import this same Git repository again. Name it e.g. `orbitiq-school`.
2. The build settings come from `vercel.json` (`bun run build`). Leave them.
3. Add these **Environment Variables** (Production):
   | Name | Value |
   |---|---|
   | `SCHOOL_HOSTS` | `yourschool.com,www.yourschool.com` |
   | `VITE_SCHOOL_ORIGIN` | `https://www.yourschool.com` |
4. Deploy.
5. **Settings → Domains**: add `yourschool.com` and `www.yourschool.com`. At your domain registrar, create the DNS records Vercel shows (an `A` record to `76.76.21.21` for the apex and a `CNAME` to `cname.vercel-dns.com` for `www`). Set `www` as primary.

What happens on the school domain (see `src/server.ts`):
- `yourschool.com/` and any company page → 301 redirect to `/school`.
- `/robots.txt`, `/sitemap.xml`, `/llms.txt` describe only the school (generated from the live programme data in `src/school/lib/siteFiles.ts`).
- Canonical URLs, Open Graph URLs and images use `VITE_SCHOOL_ORIGIN`.

The company project keeps its current domain and settings. Do **not** set `SCHOOL_HOSTS` there.

## 2. Forms → admissions@orbitiqlabs.space

Every form (applications, brochure downloads, contact, enterprise, mentor interest, newsletter) is emailed to **admissions@orbitiqlabs.space** through FormSubmit. No server to run.

**One-time step:** after deploying, submit any form once yourself. FormSubmit sends an activation email to admissions@orbitiqlabs.space. Click **Activate**. From then on every submission arrives as a formatted email. (Until activation, submissions are held.)

To send forms to a CRM instead, set `VITE_SCHOOL_FORMS_ENDPOINT` (JSON POST) and redeploy.

## 3. After go-live

- Google Search Console: add `https://www.yourschool.com` and submit `https://www.yourschool.com/sitemap.xml`.
- Test one application and one brochure download end to end.
- Optional: on the company site, link "School" to the new domain.

## 4. Content switches

- Show the Faculty page again: set `SHOW_FACULTY = true` in `src/school/content/navigation.ts`.
- Brochures: PDFs in `src/school/assets/slots/` named `futurelab1-2`, `frontier_launchpad1-3`, `grad1-4`, `r&d1-3` (catalogue order). A programme with no PDF hides its brochure section.
- Menu images: `aboutus.jpg`, `academics.jpg`, `careers.jpg`, `studentlife.jpg`, `r&i.jpg`, `faculty.jpg`, `admissions.jpg` in the same folder.
- Faculty expertise images: `expertise1.jpg` … `expertise10.jpg`.
