import { renderToStaticMarkup } from "react-dom/server";
import { pages } from "./pages";
import { Header, Footer, CTA, nav } from "./parts";
import { site, email } from "../../shared/offer.mjs";
import { published } from "../../shared/editorial.mjs";
const org = site + "/#organization";
const company = {
  "@type": "Organization",
  "@id": org,
  name: "Aureli Consulting",
  url: site,
  logo: site + "/images/aureli-logo.png",
  email,
  founder: { "@type": "Person", name: "Ali Sulaiman", url: site + "/about" },
};
export function generate(preview: boolean) {
  return pages.map(({ path, title, desc, body, kind, hidden }) => {
    const url = site + path;
    const image =
      "/share/" +
      (path === "/" ? "home" : path.slice(1).replaceAll("/", "-")) +
      ".png";
    const pageTitle = title + " | Aureli Consulting";
    const article = published().find(
      (a) => path === "/" + a.type + "/" + a.slug,
    );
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
        author: { "@id": org },
        datePublished: article.date,
        image: site + image,
      });
    const head = renderToStaticMarkup(
      <>
        <title>{pageTitle}</title>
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
          {kind !== "home" && (
            <div className="intro">
              <a href="/">Aureli Consulting</a>
              {path.startsWith("/services/") && (
                <>
                  {" "}
                  / <a href="/services">Services</a>
                </>
              )}
              {article && (
                <>
                  {" "}
                  / <a href="/insights">Insights</a>
                </>
              )}
              <h1>{title}</h1>
              <p>{desc}</p>
            </div>
          )}
          {body}
          {!["form", "error", "policy"].includes(kind || "") && (
            <section className="end" id="final-cta">
              <h2>
                Let’s find your <em>next customer.</em>
              </h2>
              <p>
                Bring your offer to a free GTM audit. We’ll look at who to
                approach and how to start.
              </p>
              <CTA kind="audit" />
            </section>
          )}
        </main>
        <Footer />
      </>,
    );
    return { path, title, image, head, html, hidden };
  });
}
