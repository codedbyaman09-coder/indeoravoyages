import Script from "next/script";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import FloatingContact from "./FloatingContact.jsx";
import { getPage, schemasFor } from "../content/metadata.js";
export default function SitePage({ pageKey, children }) {
  const page = getPage(pageKey);
  const bodyClass = page?.bodyClass || "general-page";
  const route = page?.route || `/${pageKey}`;
  
  return (
    <div className={bodyClass}>
      <Header currentFile={route} />
      {children}
      {pageKey !== "voyages" && <Footer />}
      {pageKey !== "voyages" && <FloatingContact />}
      {schemasFor(pageKey).map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <Script
        src={pageKey === "index" ? "/app.js" : "/pages.js"}
        strategy="afterInteractive"
      />
      <Script src="/indeora-chat.js" strategy="afterInteractive" />
    </div>
  );
}
