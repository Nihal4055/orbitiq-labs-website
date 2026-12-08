import { createFileRoute, Outlet } from "@tanstack/react-router";
import schoolCss from "@/school/styles/school.css?url";
import performanceCss from "@/school/styles/performance.css?url";
import upgradeCss from "@/school/styles/upgrade.css?url";
import aboutCss from "@/school/styles/about.css?url";
import academicsCss from "@/school/styles/academics.css?url";
import careersCss from "@/school/styles/careers.css?url";
import lifeCss from "@/school/styles/studentlife.css?url";
import researchCss from "@/school/styles/research.css?url";
import facultyCss from "@/school/styles/faculty.css?url";
import admissionsCss from "@/school/styles/admissions.css?url";
import enterpriseCss from "@/school/styles/enterprise.css?url";
import eventsCss from "@/school/styles/events.css?url";
import newsCss from "@/school/styles/news.css?url";
import reportsCss from "@/school/styles/reports.css?url";
import contactCss from "@/school/styles/contact.css?url";
import p01Css from "@/school/styles/programmes/p01.css?url";
import p15Css from "@/school/styles/programmes/p15.css?url";
import p14Css from "@/school/styles/programmes/p14.css?url";
import p13Css from "@/school/styles/programmes/p13.css?url";
import p12Css from "@/school/styles/programmes/p12.css?url";
import p11Css from "@/school/styles/programmes/p11.css?url";
import p10Css from "@/school/styles/programmes/p10.css?url";
import p09Css from "@/school/styles/programmes/p09.css?url";
import p08Css from "@/school/styles/programmes/p08.css?url";
import p07Css from "@/school/styles/programmes/p07.css?url";
import p06Css from "@/school/styles/programmes/p06.css?url";
import p05Css from "@/school/styles/programmes/p05.css?url";
import p04Css from "@/school/styles/programmes/p04.css?url";
import p03Css from "@/school/styles/programmes/p03.css?url";
import p02Css from "@/school/styles/programmes/p02.css?url";
import confCss from "@/school/styles/conferences.css?url";
import partnerCss from "@/school/styles/partner.css?url";
import finalCss from "@/school/styles/final.css?url";
import { SchoolHeader } from "@/school/components/SchoolHeader";
import { SchoolFooter } from "@/school/components/SchoolFooter";
import { useEffect } from "react";
import { loadSakuga } from "@/school/lib/sakuga";
import { installFx, themeFx } from "@/school/lib/fx";
import { installMotion } from "@/school/lib/motion";
import { useRouter } from "@tanstack/react-router";

/**
 * Layout for the OrbitIQ Labs School of Applied Intelligence & Research.
 * Isolated from the parent company site: its own stylesheet, fonts, header and footer.
 * Everything lives under /school so it can later move to a dedicated subdomain.
 */
export const Route = createFileRoute("/school")({
  head: () => ({
    links: [
      { rel: "stylesheet", href: schoolCss },
      { rel: "stylesheet", href: performanceCss },
      { rel: "stylesheet", href: upgradeCss },
      { rel: "stylesheet", href: aboutCss },
      { rel: "stylesheet", href: academicsCss },
      { rel: "stylesheet", href: careersCss },
      { rel: "stylesheet", href: lifeCss },
      { rel: "stylesheet", href: researchCss },
      { rel: "stylesheet", href: facultyCss },
      { rel: "stylesheet", href: admissionsCss },
      { rel: "stylesheet", href: enterpriseCss },
      { rel: "stylesheet", href: eventsCss },
      { rel: "stylesheet", href: newsCss },
      { rel: "stylesheet", href: reportsCss },
      { rel: "stylesheet", href: contactCss },
      { rel: "stylesheet", href: p01Css },
      { rel: "stylesheet", href: p15Css },
      { rel: "stylesheet", href: p14Css },
      { rel: "stylesheet", href: p13Css },
      { rel: "stylesheet", href: p12Css },
      { rel: "stylesheet", href: p11Css },
      { rel: "stylesheet", href: p10Css },
      { rel: "stylesheet", href: p09Css },
      { rel: "stylesheet", href: p08Css },
      { rel: "stylesheet", href: p07Css },
      { rel: "stylesheet", href: p06Css },
      { rel: "stylesheet", href: p05Css },
      { rel: "stylesheet", href: p04Css },
      { rel: "stylesheet", href: p03Css },
      { rel: "stylesheet", href: p02Css },
      { rel: "stylesheet", href: confCss },
      { rel: "stylesheet", href: partnerCss },
      { rel: "stylesheet", href: finalCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@300..700&display=swap",
      },
    ],
  }),
  component: SchoolLayout,
  errorComponent: SchoolError,
  notFoundComponent: SchoolNotFound,
});

/**
 * Route errors inside /school: retry once automatically (transient client
 * errors during navigation), then show a branded message with a retry button.
 */
function SchoolError({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    const key = `sc-retried:${location.pathname}`;
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      void router.invalidate().then(reset);
    }
    console.error(error);
  }, [error, reset, router]);
  return (
    <div className="sc-root">
      <SchoolHeader />
      <main
        id="sc-main"
        className="sc-section sc-light"
        style={{ minHeight: "70vh", paddingTop: "calc(var(--sc-header-h) + 4rem)" }}
      >
        <div className="sc-container sc-container--narrow">
          <p className="sc-eyebrow">Something went wrong</p>
          <h1 className="sc-h2" style={{ margin: "1rem 0" }}>
            This page didn’t load.
          </h1>
          <p className="sc-body">Please try again. If it keeps happening, reload the page.</p>
          <div className="sc-btns" style={{ marginTop: "2rem" }}>
            <button
              type="button"
              className="sc-btn sc-btn--primary"
              onClick={() => {
                sessionStorage.removeItem(`sc-retried:${location.pathname}`);
                void router.invalidate().then(reset);
              }}
            >
              Try again
            </button>
            <a className="sc-btn sc-btn--ghost" href="/school">
              School home
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

/** Custom 404 inside the school layout. */
function SchoolNotFound() {
  return (
    <section className="sc-404" aria-labelledby="sc-404-h">
      <div className="sc-container sc-404__in">
        <span className="sc-404__code" aria-hidden>
          4<i>0</i>4
        </span>
        <h1 id="sc-404-h">
          This page is <em>off the syllabus.</em>
        </h1>
        <p>
          The link may be old or mistyped. Every programme and page is one click away from here.
        </p>
        <div className="sc-404__btns">
          <a className="sc-btn sc-btn--primary" href="/school">
            School home
          </a>
          <a className="sc-btn sc-btn--ghost" href="/school/academics">
            All programmes
          </a>
          <a className="sc-btn sc-btn--ghost" href="/school/admissions">
            Admissions
          </a>
        </div>
      </div>
    </section>
  );
}

function SchoolLayout() {
  useEffect(() => {
    installFx();
    installMotion();
    void loadSakuga().then(themeFx);
  }, []);
  return (
    <div className="sc-root">
      <a href="#sc-main" className="sc-skip">
        Skip to content
      </a>
      <SchoolHeader />
      <main id="sc-main">
        <Outlet />
      </main>
      <SchoolFooter />
      <sakuga-toast id="sc-toast" duration={3200} />
    </div>
  );
}
