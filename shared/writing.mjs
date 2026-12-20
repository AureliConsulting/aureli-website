export const topics = [
  "Prospecting",
  "Sales operations",
  "Pricing",
  "Outreach",
];
export const relatedRoutes = {
  "/services": "Services",
  "/pricing": "Pricing and fees",
  "/faq": "Frequently asked questions",
  "/book": "Free GTM audit",
  "/services/gtm-engineering": "GTM engineering",
  "/services/managed-outbound": "Managed outbound",
  "/case-studies": "Results",
  "/test-aureli": "Test Aureli",
  "/free-prospect-list": "100 free prospects",
  "/contact": "Contact",
};
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export function toSections(text) {
  const sections = [];
  for (const part of text
    .replaceAll("\r", "")
    .split(/^##[ \t]+(.+)$/gm)
    .entries()) {
    const [index, value] = part;
    if (index === 0) {
      if (value.trim()) sections.push(["", value.trim()]);
    } else if (index % 2) sections.push([value.trim(), ""]);
    else sections.at(-1)[1] = value.trim();
  }
  return sections;
}
export function toText(sections) {
  return sections
    .map(([heading, body]) => (heading ? "## " + heading + "\n\n" : "") + body)
    .join("\n\n");
}
export function readingTime(sections) {
  return Math.max(
    1,
    Math.ceil(sections.flat().join(" ").trim().split(/\s+/).length / 210),
  );
}
export const emptyPost = {
  title: "",
  slug: "",
  summary: "",
  author: "Aureli Consulting",
  topic: topics[0],
  text: "",
  seoTitle: "",
  description: "",
  links: [],
};
export function draftFrom(article) {
  return {
    ...emptyPost,
    title: article.title,
    slug: article.slug,
    summary: article.summary,
    author: article.author,
    topic: article.topic || "Sales operations",
    text: toText(article.paragraphs),
    seoTitle: article.seoTitle || "",
    description: article.description || "",
    links: [...article.sources, ...article.related],
  };
}
export function readyIssues(post) {
  const errors = [];
  if (!post.title.trim()) errors.push("Add a headline.");
  if (!post.summary.trim()) errors.push("Write a short introduction.");
  if (!post.author.trim()) errors.push("Add a byline.");
  if (!slugPattern.test(post.slug))
    errors.push("Use a lowercase URL with hyphens.");
  const sections = toSections(post.text);
  if (!sections.length || sections.some(([, body]) => !body))
    errors.push("Write the article and fill every section.");
  return errors;
}
