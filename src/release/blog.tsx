import { Story, StoryMeta, type Article } from "./story";
import type { Page } from "./pages";
export type { Article } from "./story";
const url = (a: Article) => "/" + a.type + "/" + a.slug;
function Illustration({ topic, slug }: Pick<Article, "topic" | "slug">) {
  const money = topic === "Pricing";
  if (slug === "meeting-fees")
    return (
      <svg
        viewBox="0 0 360 242"
        aria-hidden="true"
        className="drawing"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      >
        <g transform="rotate(-7 180 120)">
          <path d="M82 196l52-136h123l36 136z" fill="currentColor" />
          <rect
            x="82"
            y="48"
            width="193"
            height="155"
            rx="5"
            fill="var(--paper)"
          />
          <path
            d="M82 80H275M94 99h168M94 124h168M94 149h168M94 174h168M118 99v91m24-91v91m24-91v91m24-91v91m24-91v91m24-91v91"
            opacity=".5"
          />
          {[104, 129, 154, 179, 204, 229, 254].map((x) => (
            <path
              key={x}
              d={"M" + x + " 58v-14a5 5 0 0 1 10 0v8"}
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
          <path d="M100 67h54m84 0h18" strokeWidth="3" />
          <g stroke="#ad5a32" strokeWidth="2.3">
            <path d="M148 105l12 13m-12 0 12-13m9 1q36-25 51-4l-9-2m9 2-1-9" />
            <ellipse cx="226" cy="111" rx="16" ry="14" />
            <path d="M219 110l5 6 9-11" />
          </g>
        </g>
      </svg>
    );
  if (topic === "Outreach")
    return (
      <svg
        viewBox="0 0 360 242"
        aria-hidden="true"
        className="drawing"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <g transform="rotate(-6 180 121)">
          <path d="M75 92l105-69 105 69v112H75Z" fill="var(--paper)" />
          <path d="M96 130V54h168v76" fill="var(--paper)" />
          <path d="M113 76h34m-34 15h128m-128 11h128m-128 11h86" />
          <path d="M75 92l105 65 105-65v112H75Z" fill="var(--paper)" />
          <path d="M75 204l85-59m125 59-85-59" />
          <circle cx="180" cy="155" r="13" fill="#ad5a32" stroke="none" />
        </g>
      </svg>
    );
  return (
    <svg
      viewBox="0 0 360 242"
      aria-hidden="true"
      className="drawing"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinejoin="round"
    >
      <g transform="rotate(-10 166 123)" fill="var(--paper)">
        <rect x="100" y="38" width="137" height="175" rx="3" />
        {[68, 84, 100, 116, 132, 148, 164, 180].map((y) => (
          <path key={y} d={"M114 " + y + "h106"} opacity=".5" />
        ))}
      </g>
      <g transform="rotate(8 196 119)" fill="var(--paper)">
        <rect x="137" y="32" width="127" height="164" rx="3" />
        <path d="M152 51h48m-48 6h30M152 74h96m-96 22h96m-96 22h96m-96 22h96m-96 22h96" />
        {money ? (
          <>
            <path d="M214 74v88M221 173h27m-27 4h27" />
            <ellipse cx="233" cy="174" rx="22" ry="11" stroke="#ab683d" />
            {[84, 107, 128, 151].map((y) => (
              <path key={y} d={"M152 " + y + "h39m38 0h18"} />
            ))}
          </>
        ) : (
          <>
            {[84, 107, 128, 151].map((y) => (
              <path key={y} d={"M154 " + y + "l3 3 6-7m10 4h55"} />
            ))}
            <path d="M165 165C186 144 204 193 226 165" stroke="#ab683d" />
          </>
        )}
      </g>
      <g transform="translate(280 154) rotate(32)" strokeWidth="2">
        <rect x="-5" y="-72" width="10" height="98" fill="currentColor" />
        <path d="M-5 27L0 42 5 27Z" fill="var(--paper)" />
        <path d="M-4-60H4" stroke="var(--paper)" />
      </g>
    </svg>
  );
}
function Blog({ articles }: { articles: Article[] }) {
  return (
    <>
      <div className="blog-intro">
        <div>
          <h1>
            The Aureli <em>Blog</em>
          </h1>
          <p>
            Notes on finding customers, getting replies and paying for meetings.
          </p>
        </div>
        <a href="/feed.xml">RSS feed ↗</a>
      </div>
      <div className="library">
        {articles.map((a) => (
          <a className="story-link" key={url(a)} href={url(a)}>
            <Illustration topic={a.topic} slug={a.slug} />
            <div>
              <StoryMeta article={a} />
              <h2>{a.title}</h2>
              <p>{a.summary}</p>
              <span>
                Read{" "}
                {a.slug === "choose-an-engagement"
                  ? "and download the worksheet"
                  : "article"}{" "}
                →
              </span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
export function blogPages(articles: Article[]): Page[] {
  return [
    {
      path: "/insights",
      kind: "blog",
      title: "The Aureli Blog",
      desc: "Practical articles about prospecting, sales operations and the cost of outbound.",
      body: <Blog articles={articles} />,
    },
    ...articles.map((a) => ({
      path: url(a),
      title: a.title,
      desc: a.description || a.summary,
      body: (
        <>
          <a className="back-blog" href="/insights">
            ← All articles
          </a>
          <Story article={a} />
        </>
      ),
      kind: "article",
    })),
  ];
}
