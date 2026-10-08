import manifest from "../content/manifest.json";
import { siteUrl } from "../content/metadata.js";
export default function sitemap() {
  return manifest.map((p) => ({ url: siteUrl + p.route }));
}
