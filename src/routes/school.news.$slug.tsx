import { createFileRoute, notFound } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { PageFeedback, ReadingProgress } from "@/school/components/Engage";
import { ARTICLES, NEWS_CATEGORIES, articleBySlug } from "@/school/content/news";
import { ArrowLink, Notice, Pic, Reveal, SLink, formatDate } from "@/school/components/primitives";
import { NewsCard } from "@/school/components/Cards";

export const Route = createFileRoute("/school/news/$slug")({
  loader: ({ params }) => {
    const a = articleBySlug(params.slug);
    if (!a) throw notFound();
    return { slug: a.slug };
  },
  head: ({ loaderData }) => {
    const a = loaderData ? articleBySlug(loaderData.slug) : undefined;
    return a ? seo(a.title, a.dek, `/news/${a.slug}`) : seo("News", "");
  },
  component: Article,
});

function Article() {
  const { slug } = Route.useLoaderData();
  const a = articleBySlug(slug)!;
  const related = ARTICLES.filter((x) => x.slug !== a.slug && x.status !== "unavailable").slice(
    0,
    3,
  );
  return (
    <>
      <section
        className="sc-section sc-light"
        style={{ paddingTop: "calc(var(--sc-header-h) + 4rem)" }}
      >
        <div className="sc-container sc-container--narrow">
          <nav aria-label="Breadcrumb">
            <ol className="sc-crumbs" style={{ color: "var(--sc-text-muted-dark)" }}>
              <li>
                <SLink href="/school">School</SLink>
              </li>
              <li>
                <SLink href="/school/news">News & Media</SLink>
              </li>
              <li>
                <span>{NEWS_CATEGORIES[a.category]}</span>
              </li>
            </ol>
          </nav>
          <h1 className="sc-h1" style={{ margin: "2rem 0 1.5rem" }}>
            {a.title}
          </h1>
          <p className="sc-lead">{a.dek}</p>
          <div className="sc-ncard__meta" style={{ marginTop: "2rem" }}>
            <span>By {a.author}</span>
            <span>{a.date ? formatDate(a.date) : "OrbitIQ School"}</span>
          </div>
        </div>
        <div className="sc-container" style={{ marginTop: "3rem" }}>
          <figure className="sc-figure sc-ar-cinema">
            <Pic k={a.image} eager />
          </figure>
        </div>
        <div className="sc-container sc-container--narrow" style={{ marginTop: "3rem" }}>
          
          <Reveal className="sc-article sc-prose" style={{ marginTop: "2.5rem" }}>
            {a.body.map((b, i) => (
              <div key={i}>
                {b.h ? <h2 style={{ color: "var(--sc-text-dark)" }}>{b.h}</h2> : null}
                <p className={i === 0 ? "sc-dropcap" : undefined}>{b.p}</p>
              </div>
            ))}
          </Reveal>
          <div style={{ marginTop: "3rem" }}>
            <ArrowLink href="/school/news">All news</ArrowLink>
          </div>
        </div>
      </section>
      <ReadingProgress label="Reading" />
      <section className="sc-section sc-light sc-section--tight">
        <div className="sc-container">
          <PageFeedback id={`news:${a.slug}`} />
        </div>
      </section>

      <section className="sc-section sc-ivory">
        <div className="sc-container">
          <h2 className="sc-h2" style={{ marginBottom: "3rem" }}>
            Related <em>stories.</em>
          </h2>
          <div className="sc-grid sc-grid--3">
            {related.map((r) => (
              <NewsCard key={r.slug} a={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
