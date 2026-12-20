import { renderToStaticMarkup } from "react-dom/server";
import { pages } from "./pages";
import { Header, Footer, nav } from "./parts";
import { site, email } from "../../shared/offer.mjs";
import { blogPages, type Article } from "./blog";
const org = site + "/#organization";
const company = {
  "@type": "Organization",
  "@id": org,
  name: "Aureli Consulting",
  url: site,
  logo: site + "/images/aureli-logo.png",
  email,
  founder: {
    "@type": "Person",
    name: "Ali Sulaiman",
    url: site + "/contact#team",
  },
};
export function generate(preview: boolean, articles: Article[]) {
  return [...pages, ...blogPages(articles)].map(
    ({ path, title, desc, body, kind, hidden }) => {
      const url = site + path;
      const image =
        "/share/" +
        (path === "/" ? "home" : path.slice(1).replaceAll("/", "-")) +
        ".png";
      const article = articles.find(
        (a) => path === "/" + a.type + "/" + a.slug,
      );
      const pageTitle = article?.seoTitle || title + " | Aureli Consulting";
      const graph: object[] = [
        company,
        {
          "@type": "WebSite",
          name: company.name,
          url: site,
          "@id": site + "/#site",
          publisher: { "@id": org },
        },
        {
          "@type": "WebPage",
          "@id": url + "#page",
          name: title,
          url,
          description: desc,
          isPartOf: { "@id": site + "/#site" },
        },
        ...nav.map(([href, name]) => ({
          "@type": "SiteNavigationElement",
          name,
          url: site + href,
        })),
      ];
      if (kind === "service")
        graph.push({
          "@type": "Service",
          name: title,
          description: desc,
          url,
          provider: { "@id": org },
        });
      if (article)
        graph.push({
          "@type": "Article",
          headline: title,
          url,
          description: desc,
          author:
            article.author === company.name
              ? { "@id": org }
              : { "@type": "Person", name: article.author },
          datePublished: article.date,
          dateModified: article.modified || article.date,
          articleSection: article.topic,
          mainEntityOfPage: url,
          image: site + image,
        });
      const head = renderToStaticMarkup(
        <>
          <title>{pageTitle}</title>
          <link
            rel="alternate"
            type="application/rss+xml"
            title="Aureli Consulting Blog"
            href="/feed.xml"
          />
          <meta name="description" content={desc} />
          <link rel="canonical" href={url} />
          {(hidden || preview) && (
            <meta name="robots" content="noindex,nofollow" />
          )}
          <meta property="og:title" content={pageTitle} />
          <meta property="og:url" content={url} />
          <meta property="og:description" content={desc} />
          <meta property="og:type" content={article ? "article" : "website"} />
          <meta property="og:image" content={site + image} />
          <meta property="og:image:alt" content={pageTitle} />
          <meta name="twitter:card" content="summary_large_image" />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": graph,
              }).replaceAll("<", "\\u003c"),
            }}
          />
        </>,
      );
      const html = renderToStaticMarkup(
        <>
          <Header path={path} />
          <main
            id="main"
            className={
              "wrap " + (kind === "home" ? "home" : "inner " + (kind || ""))
            }
            tabIndex={-1}
          >
            {kind !== "home" && !article && kind !== "blog" && (
              <div className="intro">
                {path.startsWith("/services/") && (
                  <a href="/services">← Services</a>
                )}
                <h1>{title}</h1>
                {kind !== "results" && <p>{desc}</p>}
              </div>
            )}
            {body}
          </main>
          <Footer />
        </>,
      );
      return { path, title, image, head, html, hidden };
    },
  );
}
