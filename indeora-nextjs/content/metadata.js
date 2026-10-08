import manifest from "./manifest.json";
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://indeoravoyages.com"
).replace(/\/$/, "");
export function getPage(key) {
  return manifest.find((page) => page.key === key);
}
export function pageMetadata(key) {
  const p = getPage(key);
  return {
    title: p.title,
    description: p.description,
    keywords: p.keywords,
    alternates: { canonical: siteUrl + p.route },
    openGraph: {
      title: p.title,
      description: p.description,
      url: siteUrl + p.route,
      locale: "fr_FR",
      type: "website",
    },
    twitter: { card: "summary", title: p.title, description: p.description },
  };
}
export function schemasFor(key) {
  const p = getPage(key);
  if (!p || !p.schemas) return [];
  let data = JSON.stringify(p.schemas).replaceAll(
    "https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site",
    siteUrl,
  );
  for (const item of manifest)
    data = data.replaceAll("/" + item.key + ".html", item.route);
  return JSON.parse(data);
}
