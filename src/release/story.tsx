import { readingTime, relatedRoutes } from "../../shared/writing.mjs";
export type Article = {
  title: string;
  slug: string;
  topic: string;
  summary: string;
  date: string;
  author: string;
  type: string;
  paragraphs: string[][];
  sources: string[];
  related: string[];
  modified?: string;
  seoTitle?: string;
  description?: string;
};
export function StoryMeta({ article: a }: { article: Article }) {
  return (
    <div className="story-meta">
      <span>{a.topic}</span>{" "}
      <time dateTime={a.date}>
        {a.date
          ? new Date(a.date + "T00:00:00Z").toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
              timeZone: "UTC",
            })
          : "Unpublished"}
      </time>{" "}
      · {readingTime(a.paragraphs)} min read
    </div>
  );
}
function ConversationWorksheet() {
  const columns = ["Origin", "Trigger", "Reply", "Owner", "Next step"];
  const prompts = [
    "Who reached out first?",
    "Why then?",
    "What did the buyer ask?",
    "Who followed up?",
    "What did you agree to do?",
  ];
  const csv =
    [columns.join(","), ...Array(10).fill(",,,,")].join("\r\n") + "\r\n";
  return (
    <div className="worksheet">
      <h2>Ten-conversation worksheet</h2>
      <p>
        Fill one row per conversation. Leave a cell blank if you don’t know what
        happened. Look for the column with the most gaps.
      </p>
      <dl>
        {columns.map((col, i) => (
          <div key={col}>
            <dt>{col}</dt>
            <dd>{prompts[i]}</dd>
          </div>
        ))}
      </dl>
      <a
        download="aureli-conversation-review.csv"
        href={"data:text/csv;charset=utf-8," + encodeURIComponent(csv)}
      >
        Download the blank worksheet (CSV) ↓
      </a>
    </div>
  );
}
export function Story({ article: a }: { article: Article }) {
  const links = [...a.sources, ...a.related] as (keyof typeof relatedRoutes)[];
  return (
    <article className="story">
      <StoryMeta article={a} />
      <h1>{a.title}</h1>
      <p className="standfirst">{a.summary}</p>
      <p className="byline">
        By {a.author}
        {a.modified && a.modified !== a.date && " · Updated " + a.modified}
      </p>
      {a.paragraphs.map(([heading, body], i) => (
        <div key={i}>
          {heading && <h2>{heading}</h2>}
          {body.split(/\n\s*\n/).map((paragraph, j) => (
            <p key={j}>{paragraph}</p>
          ))}
        </div>
      ))}
      {a.slug === "choose-an-engagement" && <ConversationWorksheet />}
      {links.length > 0 && (
        <div className="related">
          <h2>Related pages</h2>
          {links.map((url) => (
            <a key={url} href={url}>
              {relatedRoutes[url]} →
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
