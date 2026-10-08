import { siteUrl } from "../content/metadata.js";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: siteUrl + "/sitemap.xml",
  };
}
