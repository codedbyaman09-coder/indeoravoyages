import type { Metadata } from "next";

import PageBehaviour from "../../_components/PageBehaviour";

const DEFAULT_PROGRAMME = {
  eyebrow: "LES GRANDES ÉTAPES",
  title: "Un fil conducteur. Votre liberté.",
  ctaText: "",
  ctaLink: "",
  desc: "Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.",
  days: [
    { dayNumber: "01", title: "Delhi", desc: "Arrivée et première immersion dans la capitale, selon votre heure de vol." },
    { dayNumber: "02", title: "Rishikesh", desc: "Rejoindre les rives du Gange au pied des contreforts himalayens." },
    { dayNumber: "03", title: "Haridwar", desc: "Assister aux rituels du soir et observer la dévotion au bord du fleuve." },
    { dayNumber: "04", title: "Varanasi", desc: "La ville sainte par excellence, ses ruelles et ses ghâts illuminés." }
  ]
};

const DEFAULT_FAQ = {
  eyebrow: "AVANT DE CHOISIR",
  title: "Questions pour préparer ce voyage.",
  bottomLinkText: "Toutes les questions fréquentes →",
  bottomLinkUrl: "/faq",
  items: [
    {
      question: "Peut-on modifier les étapes et la durée ?",
      answer: "Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours."
    },
    {
      question: "Comment choisir nos hébergements ?",
      answer: "Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation."
    },
    {
      question: "Comment connaître le prix et les prestations ?",
      answer: "Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément."
    }
  ]
};

const DEFAULT_RELATED_JOURNEYS = {
  eyebrow: "PROLONGER L’INSPIRATION",
  title: "D’autres itinéraires à découvrir.",
  allLinkText: "Toute notre collection →",
  allLinkUrl: "/voyages",
  journeys: [
    {
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "Aux sources du Gange",
      desc: "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
      image: "/varanasi-opt-960.webp",
      link: "/sources-gange",
      linkText: "Découvrir le parcours →"
    },
    {
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "Sur les pas du Bouddha",
      desc: "Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.",
      image: "/varanasi-opt-960.webp",
      link: "/sur-les-pas-bouddha",
      linkText: "Découvrir le parcours →"
    },
    {
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "De palais en villages.",
      desc: "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
      image: "/jaipur-opt-960.webp",
      link: "/rajasthan",
      linkText: "Découvrir le parcours →"
    }
  ]
};

const DEFAULT_CTA = {
  eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
  title: "Et si nous en parlions ?",
  desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
  buttonText: "Créons votre voyage",
  buttonLink: "/creer-mon-voyage?envie=Aux%20sources%20du%20Gange"
};

const DEFAULT_WHY_INDEORA = {
  eyebrow: "L’ATTENTION INDEORA",
  title: "Pourquoi voyager ",
  titleHighlight: "avec Indeora ?",
  linkText: "Rencontrer notre équipe →",
  linkUrl: "/a-propos",
  features: [
    {
      title: "Experts locaux",
      desc: "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      illustrationClass: "why-illustration-1",
      icon: "/why-icon-local.svg"
    },
    {
      title: "Voyages sur mesure",
      desc: "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      illustrationClass: "why-illustration-2",
      icon: "/why-icon-tailored.svg"
    },
    {
      title: "Guides privés",
      desc: "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      illustrationClass: "why-illustration-3",
      icon: "/why-icon-guides.svg"
    },
    {
      title: "Assistance voyage 24h/24 et 7j/7",
      desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      illustrationClass: "why-illustration-4",
      icon: "/why-icon-assistance.svg"
    }
  ]
};

export const metadata: Metadata = {
  title: "Aux sources du Gange — voyage sur mesure en Inde | Indeora Voyages",
  description:
    "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
};

const behaviour = {
  "bodyClass": "journey-page",
  "bodyId": "page-top",
  "scripts": [
    {
      "src": "/pages.js",
      "type": "",
      "code": ""
    },
    {
      "src": "/indeora-chat.js",
      "type": "",
      "code": ""
    },
    {
      "src": "/cookie-preferences.js",
      "type": "",
      "code": ""
    },
    {
      "src": "/page-transition.js",
      "type": "",
      "code": ""
    }
  ]
};

export default function Page({ heroData, heroThemeData, postageData, postageThemeData, factsData, factsThemeData, chaptersData, chaptersThemeData, highlightsData, highlightsThemeData, filVoyageData, filVoyageThemeData, rythmeData, rythmeThemeData, adviceData, adviceThemeData, programmeData, programmeThemeData, organisationData, organisationThemeData, logisticsData, logisticsThemeData, faqData, faqThemeData, relatedJourneysData, relatedJourneysThemeData, ctaData, ctaThemeData, whyIndeoraData, whyIndeoraThemeData }: { heroData?: any; heroThemeData?: any; postageData?: any; postageThemeData?: any; factsData?: any; factsThemeData?: any; chaptersData?: any; chaptersThemeData?: any; highlightsData?: any; highlightsThemeData?: any; filVoyageData?: any; filVoyageThemeData?: any; rythmeData?: any; rythmeThemeData?: any; adviceData?: any; adviceThemeData?: any; programmeData?: any; programmeThemeData?: any; organisationData?: any; organisationThemeData?: any; logisticsData?: any; logisticsThemeData?: any; faqData?: any; faqThemeData?: any; relatedJourneysData?: any; relatedJourneysThemeData?: any; ctaData?: any; ctaThemeData?: any; whyIndeoraData?: any; whyIndeoraThemeData?: any }) {
  const heroImage = heroData?.image || heroData?.bgImage || "/varanasi-opt-1600.webp";

  return (
    <>
      <link rel="stylesheet" href={"/style.css"} />
      <link rel="stylesheet" href={"/signature.css"} />
      <link rel="stylesheet" href={"/indeora-chat.css"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/sources-gange.html#page\", \"url\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/sources-gange.html\", \"name\": \"Aux sources du Gange — voyage sur mesure en Inde | Indeora Voyages\", \"description\": \"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.\", \"inLanguage\": \"fr\", \"isPartOf\": {\"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/#website\"}, \"keywords\": \"Indeora Voyages, voyage en Inde, Aux sources du Gange — voyage sur mesure en Inde, voyage Gange, Varanasi, Rishikesh\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Aux sources du Gange — voyage sur mesure en Inde\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/sources-gange.html\"}]}]}" }} />
      <PageBehaviour {...behaviour} />
      <a className={"skip-link"} href={"#main-content"}>
        {"Aller au contenu"}
      </a>
      <header className={"refined-nav"}>
        <div className={"nav-start"}>
          <details className={"site-menu"}>
            <summary aria-label={"Ouvrir le menu"}>
              <span className={"menu-lines"} aria-hidden={"true"}>
              </span>
              <span className={"menu-label"}>
                {"Menu"}
              </span>
            </summary>
            <nav aria-label={"Menu complet"}>
              <p className={"eyebrow"}>
                {"EXPLORER L’INDE"}
              </p>
              <a href={"/destinations"}>
                {"Destinations"}
              </a>
              <a href={"/voyages"}>
                {"Nos voyages"}
              </a>
              <a href={"/inspirations"}>
                {"Inspirations & festivals"}
              </a>
              <a href={"/voyage-sur-mesure"}>
                {"Voyage sur mesure"}
              </a>
              <a href={"/yoga-ayurveda"}>
                {"Yoga & Ayurveda"}
              </a>
              <p className={"eyebrow"}>
                {"LA MAISON INDEORA"}
              </p>
              <a href={"/a-propos"}>
                {"Notre équipe"}
              </a>
              <a href={"/esprit-indeora"}>
                {"L’esprit Indeora"}
              </a>
              <a href={"/experiences"}>
                {"Expériences en Inde"}
              </a>
              <a href={"/conseils-pratiques"}>
                {"Guide pratique"}
              </a>
              <a href={"/faq"}>
                {"Questions fréquentes"}
              </a>
              <a href={"/creer-mon-voyage"}>
                {"Parlons de votre voyage"}
              </a>
            </nav>
          </details>
          <nav className={"desktop-nav"} aria-label={"Navigation principale"}>
            <a href={"/destinations"}>
              {"Destinations"}
            </a>
            <a href={"/voyages"}>
              {"Nos voyages"}
            </a>
            <a href={"/inspirations"}>
              {"Inspirations"}
            </a>
          </nav>
        </div>
        <a className={"brand"} href={"/"} aria-label={"Indeora Voyages, accueil"}>
          <img src={"/indeora-logo-lossless.webp"} alt={"Indeora Voyages · Voyage autrement"} width={"6276"} height={"2779"} decoding={"async"} />
        </a>
        <div className={"nav-end"}>
          <nav className={"desktop-nav nav-secondary"} aria-label={"Préparer et découvrir Indeora"}>
            <a href={"/conseils-pratiques"}>
              {"Guide pratique"}
            </a>
            <a href={"/a-propos"}>
              {"Notre équipe"}
            </a>
          </nav>
          <a className={"button gold"} href={"/creer-mon-voyage"}>
            <span className={"nav-cta-full"}>
              {"Parlons de votre voyage"}
            </span>
            <span className={"nav-cta-short"}>
              {"Parlons-en"}
            </span>
          </a>
        </div>
      </header>
      <main id={"main-content"}>
        <section
          className={"page-hero"}
          style={heroThemeData?.section ? {
            ...(heroThemeData.section.backgroundColor ? { backgroundColor: heroThemeData.section.backgroundColor } : {}),
            ...(heroThemeData.section.margin ? { margin: heroThemeData.section.margin } : {}),
            ...(heroThemeData.section.padding ? { padding: heroThemeData.section.padding } : {}),
            ...(heroThemeData.section.border ? { border: heroThemeData.section.border } : {}),
            ...(heroThemeData.section.borderRadius ? { borderRadius: heroThemeData.section.borderRadius } : {}),
            ...(heroThemeData.section.width ? { width: heroThemeData.section.width } : {}),
            ...(heroThemeData.section.height ? { height: heroThemeData.section.height } : {}),
          } : undefined}
        >
          <nav
            className={"hero-breadcrumbs"}
            aria-label={"Fil d’Ariane"}
            style={heroThemeData?.breadcrumbs ? {
              ...(heroThemeData.breadcrumbs.color ? { color: heroThemeData.breadcrumbs.color } : {}),
              ...(heroThemeData.breadcrumbs.fontSize ? { fontSize: heroThemeData.breadcrumbs.fontSize } : {}),
              ...(heroThemeData.breadcrumbs.fontWeight ? { fontWeight: heroThemeData.breadcrumbs.fontWeight } : {}),
              ...(heroThemeData.breadcrumbs.fontFamily ? { fontFamily: heroThemeData.breadcrumbs.fontFamily } : {}),
              ...(heroThemeData.breadcrumbs.letterSpacing ? { letterSpacing: heroThemeData.breadcrumbs.letterSpacing } : {}),
              ...(heroThemeData.breadcrumbs.lineHeight ? { lineHeight: heroThemeData.breadcrumbs.lineHeight } : {}),
              ...(heroThemeData.breadcrumbs.margin ? { margin: heroThemeData.breadcrumbs.margin } : {}),
              ...(heroThemeData.breadcrumbs.padding ? { padding: heroThemeData.breadcrumbs.padding } : {}),
            } : undefined}
          >
            <a href={"/"} style={heroThemeData?.breadcrumbs?.color ? { color: heroThemeData.breadcrumbs.color } : undefined}>
              {"Accueil"}
            </a>
            <span style={heroThemeData?.breadcrumbs?.color ? { color: heroThemeData.breadcrumbs.color } : undefined}>
              {"/"}
            </span>
            <span style={heroThemeData?.breadcrumbs?.color ? { color: heroThemeData.breadcrumbs.color } : undefined}>
              {"Aux sources du Gange — voyage sur mesure en Inde"}
            </span>
          </nav>
          <img
            src={heroData?.image || heroImage}
            alt={heroData?.imageAlt || "Aux sources du Gange"}
            width={"1936"}
            height={"1288"}
            decoding={"async"}
            fetchPriority={"high"}
            srcSet={`${heroData?.image || heroImage} 1600w`}
            sizes={"100vw"}
            style={{
              objectFit: (heroThemeData?.image?.objectFit as any) || 'cover',
              objectPosition: heroThemeData?.image?.objectPosition || 'center',
              height: heroThemeData?.image?.height || '100%',
              width: heroThemeData?.image?.width || '100%',
              position: 'absolute',
              top: 0,
              left: 0,
              zIndex: -1,
              ...(heroThemeData?.image?.borderRadius ? { borderRadius: heroThemeData.image.borderRadius } : {})
            }}
          />
          <div
            style={heroThemeData?.content ? {
              ...(heroThemeData.content.backgroundColor ? { backgroundColor: heroThemeData.content.backgroundColor } : {}),
              ...(heroThemeData.content.margin ? { margin: heroThemeData.content.margin } : {}),
              ...(heroThemeData.content.padding ? { padding: heroThemeData.content.padding } : {}),
              ...(heroThemeData.content.width ? { width: heroThemeData.content.width } : {}),
              ...(heroThemeData.content.maxWidth ? { maxWidth: heroThemeData.content.maxWidth } : {}),
            } : undefined}
          >
            <p
              className={"eyebrow"}
              style={heroThemeData?.eyebrow ? {
                ...(heroThemeData.eyebrow.color ? { color: heroThemeData.eyebrow.color } : {}),
                ...(heroThemeData.eyebrow.backgroundColor ? { backgroundColor: heroThemeData.eyebrow.backgroundColor } : {}),
                ...(heroThemeData.eyebrow.fontSize ? { fontSize: heroThemeData.eyebrow.fontSize } : {}),
                ...(heroThemeData.eyebrow.fontWeight ? { fontWeight: heroThemeData.eyebrow.fontWeight } : {}),
                ...(heroThemeData.eyebrow.fontFamily ? { fontFamily: heroThemeData.eyebrow.fontFamily } : {}),
                ...(heroThemeData.eyebrow.textAlign ? { textAlign: heroThemeData.eyebrow.textAlign as any } : {}),
                ...(heroThemeData.eyebrow.textTransform ? { textTransform: heroThemeData.eyebrow.textTransform as any } : {}),
                ...(heroThemeData.eyebrow.letterSpacing ? { letterSpacing: heroThemeData.eyebrow.letterSpacing } : {}),
                ...(heroThemeData.eyebrow.lineHeight ? { lineHeight: heroThemeData.eyebrow.lineHeight } : {}),
                ...(heroThemeData.eyebrow.margin ? { margin: heroThemeData.eyebrow.margin } : {}),
                ...(heroThemeData.eyebrow.padding ? { padding: heroThemeData.eyebrow.padding } : {}),
              } : undefined}
            >
              {heroData?.eyebrow || "VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE"}
            </p>
            <h1
              style={heroThemeData?.title ? {
                ...(heroThemeData.title.color ? { color: heroThemeData.title.color } : {}),
                ...(heroThemeData.title.backgroundColor ? { backgroundColor: heroThemeData.title.backgroundColor } : {}),
                ...(heroThemeData.title.fontSize ? { fontSize: heroThemeData.title.fontSize } : {}),
                ...(heroThemeData.title.fontWeight ? { fontWeight: heroThemeData.title.fontWeight } : {}),
                ...(heroThemeData.title.fontFamily ? { fontFamily: heroThemeData.title.fontFamily } : {}),
                ...(heroThemeData.title.textAlign ? { textAlign: heroThemeData.title.textAlign as any } : {}),
                ...(heroThemeData.title.textTransform ? { textTransform: heroThemeData.title.textTransform as any } : {}),
                ...(heroThemeData.title.letterSpacing ? { letterSpacing: heroThemeData.title.letterSpacing } : {}),
                ...(heroThemeData.title.lineHeight ? { lineHeight: heroThemeData.title.lineHeight } : {}),
                ...(heroThemeData.title.margin ? { margin: heroThemeData.title.margin } : {}),
                ...(heroThemeData.title.padding ? { padding: heroThemeData.title.padding } : {}),
              } : undefined}
            >
              {heroData?.title ? (
                heroData.title.includes('\n') ? (
                  heroData.title.split('\n').map((part: string, idx: number) => (
                    <span key={idx}>
                      {idx === 0 ? part : <em>{part}</em>}
                      {idx < heroData.title.split('\n').length - 1 && <br />}
                    </span>
                  ))
                ) : (
                  heroData.title
                )
              ) : (
                "Aux sources du Gange"
              )}
            </h1>
            <p
              style={heroThemeData?.desc ? {
                ...(heroThemeData.desc.color ? { color: heroThemeData.desc.color } : {}),
                ...(heroThemeData.desc.backgroundColor ? { backgroundColor: heroThemeData.desc.backgroundColor } : {}),
                ...(heroThemeData.desc.fontSize ? { fontSize: heroThemeData.desc.fontSize } : {}),
                ...(heroThemeData.desc.fontWeight ? { fontWeight: heroThemeData.desc.fontWeight } : {}),
                ...(heroThemeData.desc.fontFamily ? { fontFamily: heroThemeData.desc.fontFamily } : {}),
                ...(heroThemeData.desc.textAlign ? { textAlign: heroThemeData.desc.textAlign as any } : {}),
                ...(heroThemeData.desc.textTransform ? { textTransform: heroThemeData.desc.textTransform as any } : {}),
                ...(heroThemeData.desc.letterSpacing ? { letterSpacing: heroThemeData.desc.letterSpacing } : {}),
                ...(heroThemeData.desc.lineHeight ? { lineHeight: heroThemeData.desc.lineHeight } : {}),
                ...(heroThemeData.desc.margin ? { margin: heroThemeData.desc.margin } : {}),
                ...(heroThemeData.desc.padding ? { padding: heroThemeData.desc.padding } : {}),
              } : undefined}
            >
              {heroData?.desc || heroData?.subtitle || "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre."}
            </p>
          </div>
        </section>
        <section
          className={"postage-strip"}
          aria-label={"Notre signature"}
          style={postageThemeData?.section ? {
            ...(postageThemeData.section.backgroundColor ? { backgroundColor: postageThemeData.section.backgroundColor } : {}),
            ...(postageThemeData.section.margin ? { margin: postageThemeData.section.margin } : {}),
            ...(postageThemeData.section.padding ? { padding: postageThemeData.section.padding } : {}),
            ...(postageThemeData.section.border ? { border: postageThemeData.section.border } : {}),
            ...(postageThemeData.section.borderRadius ? { borderRadius: postageThemeData.section.borderRadius } : {}),
            ...(postageThemeData.section.width ? { width: postageThemeData.section.width } : {}),
            ...(postageThemeData.section.height ? { height: postageThemeData.section.height } : {}),
            ...(postageThemeData.section.gap ? { gap: postageThemeData.section.gap } : {}),
          } : undefined}
        >
          <div
            className={"postage-copy"}
            style={postageThemeData?.copy ? {
              ...(postageThemeData.copy.backgroundColor ? { backgroundColor: postageThemeData.copy.backgroundColor } : {}),
              ...(postageThemeData.copy.margin ? { margin: postageThemeData.copy.margin } : {}),
              ...(postageThemeData.copy.padding ? { padding: postageThemeData.copy.padding } : {}),
              ...(postageThemeData.copy.width ? { width: postageThemeData.copy.width } : {}),
              ...(postageThemeData.copy.maxWidth ? { maxWidth: postageThemeData.copy.maxWidth } : {}),
            } : undefined}
          >
            <p
              className={"eyebrow"}
              style={postageThemeData?.eyebrow ? {
                ...(postageThemeData.eyebrow.color ? { color: postageThemeData.eyebrow.color } : {}),
                ...(postageThemeData.eyebrow.backgroundColor ? { backgroundColor: postageThemeData.eyebrow.backgroundColor } : {}),
                ...(postageThemeData.eyebrow.fontSize ? { fontSize: postageThemeData.eyebrow.fontSize } : {}),
                ...(postageThemeData.eyebrow.fontWeight ? { fontWeight: postageThemeData.eyebrow.fontWeight } : {}),
                ...(postageThemeData.eyebrow.fontFamily ? { fontFamily: postageThemeData.eyebrow.fontFamily } : {}),
                ...(postageThemeData.eyebrow.textAlign ? { textAlign: postageThemeData.eyebrow.textAlign as any } : {}),
                ...(postageThemeData.eyebrow.textTransform ? { textTransform: postageThemeData.eyebrow.textTransform as any } : {}),
                ...(postageThemeData.eyebrow.letterSpacing ? { letterSpacing: postageThemeData.eyebrow.letterSpacing } : {}),
                ...(postageThemeData.eyebrow.lineHeight ? { lineHeight: postageThemeData.eyebrow.lineHeight } : {}),
                ...(postageThemeData.eyebrow.margin ? { margin: postageThemeData.eyebrow.margin } : {}),
                ...(postageThemeData.eyebrow.padding ? { padding: postageThemeData.eyebrow.padding } : {}),
              } : undefined}
            >
              {postageData?.eyebrow || "VOYAGER AUTREMENT"}
            </p>
            <h2
              style={postageThemeData?.title ? {
                ...(postageThemeData.title.color ? { color: postageThemeData.title.color } : {}),
                ...(postageThemeData.title.backgroundColor ? { backgroundColor: postageThemeData.title.backgroundColor } : {}),
                ...(postageThemeData.title.fontSize ? { fontSize: postageThemeData.title.fontSize } : {}),
                ...(postageThemeData.title.fontWeight ? { fontWeight: postageThemeData.title.fontWeight } : {}),
                ...(postageThemeData.title.fontFamily ? { fontFamily: postageThemeData.title.fontFamily } : {}),
                ...(postageThemeData.title.textAlign ? { textAlign: postageThemeData.title.textAlign as any } : {}),
                ...(postageThemeData.title.textTransform ? { textTransform: postageThemeData.title.textTransform as any } : {}),
                ...(postageThemeData.title.letterSpacing ? { letterSpacing: postageThemeData.title.letterSpacing } : {}),
                ...(postageThemeData.title.lineHeight ? { lineHeight: postageThemeData.title.lineHeight } : {}),
                ...(postageThemeData.title.margin ? { margin: postageThemeData.title.margin } : {}),
                ...(postageThemeData.title.padding ? { padding: postageThemeData.title.padding } : {}),
              } : undefined}
            >
              {postageData?.title || "L’Inde commence là où les itinéraires s’arrêtent."}
            </h2>
            <p
              style={postageThemeData?.desc ? {
                ...(postageThemeData.desc.color ? { color: postageThemeData.desc.color } : {}),
                ...(postageThemeData.desc.backgroundColor ? { backgroundColor: postageThemeData.desc.backgroundColor } : {}),
                ...(postageThemeData.desc.fontSize ? { fontSize: postageThemeData.desc.fontSize } : {}),
                ...(postageThemeData.desc.fontWeight ? { fontWeight: postageThemeData.desc.fontWeight } : {}),
                ...(postageThemeData.desc.fontFamily ? { fontFamily: postageThemeData.desc.fontFamily } : {}),
                ...(postageThemeData.desc.textAlign ? { textAlign: postageThemeData.desc.textAlign as any } : {}),
                ...(postageThemeData.desc.textTransform ? { textTransform: postageThemeData.desc.textTransform as any } : {}),
                ...(postageThemeData.desc.letterSpacing ? { letterSpacing: postageThemeData.desc.letterSpacing } : {}),
                ...(postageThemeData.desc.lineHeight ? { lineHeight: postageThemeData.desc.lineHeight } : {}),
                ...(postageThemeData.desc.margin ? { margin: postageThemeData.desc.margin } : {}),
                ...(postageThemeData.desc.padding ? { padding: postageThemeData.desc.padding } : {}),
              } : undefined}
            >
              {postageData?.desc || "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."}
            </p>
          </div>
          <div
            className={"postage-seal original-indeora-stamp"}
            aria-hidden={"true"}
            style={postageThemeData?.seal ? {
              ...(postageThemeData.seal.backgroundColor ? { backgroundColor: postageThemeData.seal.backgroundColor } : {}),
              ...(postageThemeData.seal.margin ? { margin: postageThemeData.seal.margin } : {}),
              ...(postageThemeData.seal.padding ? { padding: postageThemeData.seal.padding } : {}),
              ...(postageThemeData.seal.border ? { border: postageThemeData.seal.border } : {}),
              ...(postageThemeData.seal.borderRadius ? { borderRadius: postageThemeData.seal.borderRadius } : {}),
              ...(postageThemeData.seal.width ? { width: postageThemeData.seal.width } : {}),
              ...(postageThemeData.seal.height ? { height: postageThemeData.seal.height } : {}),
            } : undefined}
          >
          </div>
        </section>
        <section
          className={"journey-facts"}
          style={factsThemeData?.section ? {
            ...(factsThemeData.section.backgroundColor ? { backgroundColor: factsThemeData.section.backgroundColor } : {}),
            ...(factsThemeData.section.margin ? { margin: factsThemeData.section.margin } : {}),
            ...(factsThemeData.section.padding ? { padding: factsThemeData.section.padding } : {}),
            ...(factsThemeData.section.border ? { border: factsThemeData.section.border } : {}),
            ...(factsThemeData.section.borderRadius ? { borderRadius: factsThemeData.section.borderRadius } : {}),
            ...(factsThemeData.section.gap ? { gap: factsThemeData.section.gap } : {}),
            ...(factsThemeData.section.width ? { width: factsThemeData.section.width } : {}),
          } : undefined}
        >
          <div
            style={factsThemeData?.item ? {
              ...(factsThemeData.item.backgroundColor ? { backgroundColor: factsThemeData.item.backgroundColor } : {}),
              ...(factsThemeData.item.padding ? { padding: factsThemeData.item.padding } : {}),
              ...(factsThemeData.item.margin ? { margin: factsThemeData.item.margin } : {}),
              ...(factsThemeData.item.border ? { border: factsThemeData.item.border } : {}),
              ...(factsThemeData.item.borderRadius ? { borderRadius: factsThemeData.item.borderRadius } : {}),
              ...(factsThemeData.item.textAlign ? { textAlign: factsThemeData.item.textAlign as any } : {}),
            } : undefined}
          >
            <span
              style={factsThemeData?.label ? {
                ...(factsThemeData.label.color ? { color: factsThemeData.label.color } : {}),
                ...(factsThemeData.label.fontSize ? { fontSize: factsThemeData.label.fontSize } : {}),
                ...(factsThemeData.label.fontWeight ? { fontWeight: factsThemeData.label.fontWeight } : {}),
                ...(factsThemeData.label.fontFamily ? { fontFamily: factsThemeData.label.fontFamily } : {}),
                ...(factsThemeData.label.letterSpacing ? { letterSpacing: factsThemeData.label.letterSpacing } : {}),
                ...(factsThemeData.label.lineHeight ? { lineHeight: factsThemeData.label.lineHeight } : {}),
                ...(factsThemeData.label.textTransform ? { textTransform: factsThemeData.label.textTransform as any } : {}),
                ...(factsThemeData.label.margin ? { margin: factsThemeData.label.margin } : {}),
              } : undefined}
            >
              {factsData?.label1 || "RYTHME"}
            </span>
            <strong
              style={factsThemeData?.value ? {
                ...(factsThemeData.value.color ? { color: factsThemeData.value.color } : {}),
                ...(factsThemeData.value.fontSize ? { fontSize: factsThemeData.value.fontSize } : {}),
                ...(factsThemeData.value.fontWeight ? { fontWeight: factsThemeData.value.fontWeight } : {}),
                ...(factsThemeData.value.fontFamily ? { fontFamily: factsThemeData.value.fontFamily } : {}),
                ...(factsThemeData.value.letterSpacing ? { letterSpacing: factsThemeData.value.letterSpacing } : {}),
                ...(factsThemeData.value.lineHeight ? { lineHeight: factsThemeData.value.lineHeight } : {}),
                ...(factsThemeData.value.margin ? { margin: factsThemeData.value.margin } : {}),
              } : undefined}
            >
              {factsData?.value1 || "Culture & spiritualité"}
            </strong>
          </div>
          <div
            style={factsThemeData?.item ? {
              ...(factsThemeData.item.backgroundColor ? { backgroundColor: factsThemeData.item.backgroundColor } : {}),
              ...(factsThemeData.item.padding ? { padding: factsThemeData.item.padding } : {}),
              ...(factsThemeData.item.margin ? { margin: factsThemeData.item.margin } : {}),
              ...(factsThemeData.item.border ? { border: factsThemeData.item.border } : {}),
              ...(factsThemeData.item.borderRadius ? { borderRadius: factsThemeData.item.borderRadius } : {}),
              ...(factsThemeData.item.textAlign ? { textAlign: factsThemeData.item.textAlign as any } : {}),
            } : undefined}
          >
            <span
              style={factsThemeData?.label ? {
                ...(factsThemeData.label.color ? { color: factsThemeData.label.color } : {}),
                ...(factsThemeData.label.fontSize ? { fontSize: factsThemeData.label.fontSize } : {}),
                ...(factsThemeData.label.fontWeight ? { fontWeight: factsThemeData.label.fontWeight } : {}),
                ...(factsThemeData.label.fontFamily ? { fontFamily: factsThemeData.label.fontFamily } : {}),
                ...(factsThemeData.label.letterSpacing ? { letterSpacing: factsThemeData.label.letterSpacing } : {}),
                ...(factsThemeData.label.lineHeight ? { lineHeight: factsThemeData.label.lineHeight } : {}),
                ...(factsThemeData.label.textTransform ? { textTransform: factsThemeData.label.textTransform as any } : {}),
                ...(factsThemeData.label.margin ? { margin: factsThemeData.label.margin } : {}),
              } : undefined}
            >
              {factsData?.label2 || "PARCOURS"}
            </span>
            <strong
              style={factsThemeData?.value ? {
                ...(factsThemeData.value.color ? { color: factsThemeData.value.color } : {}),
                ...(factsThemeData.value.fontSize ? { fontSize: factsThemeData.value.fontSize } : {}),
                ...(factsThemeData.value.fontWeight ? { fontWeight: factsThemeData.value.fontWeight } : {}),
                ...(factsThemeData.value.fontFamily ? { fontFamily: factsThemeData.value.fontFamily } : {}),
                ...(factsThemeData.value.letterSpacing ? { letterSpacing: factsThemeData.value.letterSpacing } : {}),
                ...(factsThemeData.value.lineHeight ? { lineHeight: factsThemeData.value.lineHeight } : {}),
                ...(factsThemeData.value.margin ? { margin: factsThemeData.value.margin } : {}),
              } : undefined}
            >
              {factsData?.value2 || "Delhi · Rishikesh · Haridwar · Varanasi"}
            </strong>
          </div>
          <div
            style={factsThemeData?.item ? {
              ...(factsThemeData.item.backgroundColor ? { backgroundColor: factsThemeData.item.backgroundColor } : {}),
              ...(factsThemeData.item.padding ? { padding: factsThemeData.item.padding } : {}),
              ...(factsThemeData.item.margin ? { margin: factsThemeData.item.margin } : {}),
              ...(factsThemeData.item.border ? { border: factsThemeData.item.border } : {}),
              ...(factsThemeData.item.borderRadius ? { borderRadius: factsThemeData.item.borderRadius } : {}),
              ...(factsThemeData.item.textAlign ? { textAlign: factsThemeData.item.textAlign as any } : {}),
            } : undefined}
          >
            <span
              style={factsThemeData?.label ? {
                ...(factsThemeData.label.color ? { color: factsThemeData.label.color } : {}),
                ...(factsThemeData.label.fontSize ? { fontSize: factsThemeData.label.fontSize } : {}),
                ...(factsThemeData.label.fontWeight ? { fontWeight: factsThemeData.label.fontWeight } : {}),
                ...(factsThemeData.label.fontFamily ? { fontFamily: factsThemeData.label.fontFamily } : {}),
                ...(factsThemeData.label.letterSpacing ? { letterSpacing: factsThemeData.label.letterSpacing } : {}),
                ...(factsThemeData.label.lineHeight ? { lineHeight: factsThemeData.label.lineHeight } : {}),
                ...(factsThemeData.label.textTransform ? { textTransform: factsThemeData.label.textTransform as any } : {}),
                ...(factsThemeData.label.margin ? { margin: factsThemeData.label.margin } : {}),
              } : undefined}
            >
              {factsData?.label3 || "FORMULE"}
            </span>
            <strong
              style={factsThemeData?.value ? {
                ...(factsThemeData.value.color ? { color: factsThemeData.value.color } : {}),
                ...(factsThemeData.value.fontSize ? { fontSize: factsThemeData.value.fontSize } : {}),
                ...(factsThemeData.value.fontWeight ? { fontWeight: factsThemeData.value.fontWeight } : {}),
                ...(factsThemeData.value.fontFamily ? { fontFamily: factsThemeData.value.fontFamily } : {}),
                ...(factsThemeData.value.letterSpacing ? { letterSpacing: factsThemeData.value.letterSpacing } : {}),
                ...(factsThemeData.value.lineHeight ? { lineHeight: factsThemeData.value.lineHeight } : {}),
                ...(factsThemeData.value.margin ? { margin: factsThemeData.value.margin } : {}),
              } : undefined}
            >
              {factsData?.value3 || "Sur mesure · devis personnalisé"}
            </strong>
          </div>
        </section>
        <nav
          className={"journey-chapters"}
          aria-label={"Dans ce voyage"}
          style={chaptersThemeData?.nav && Object.values(chaptersThemeData.nav).some(v => v) ? {
            ...(chaptersThemeData.nav.backgroundColor ? { backgroundColor: chaptersThemeData.nav.backgroundColor } : {}),
            ...(chaptersThemeData.nav.padding ? { padding: chaptersThemeData.nav.padding } : {}),
            ...(chaptersThemeData.nav.margin ? { margin: chaptersThemeData.nav.margin } : {}),
            ...(chaptersThemeData.nav.border ? { border: chaptersThemeData.nav.border } : {}),
            ...(chaptersThemeData.nav.borderRadius ? { borderRadius: chaptersThemeData.nav.borderRadius } : {}),
            ...(chaptersThemeData.nav.gap ? { gap: chaptersThemeData.nav.gap } : {}),
            ...(chaptersThemeData.nav.width ? { width: chaptersThemeData.nav.width } : {}),
          } : undefined}
        >
          <a
            href={"#moments"}
            style={chaptersThemeData?.link && Object.values(chaptersThemeData.link).some(v => v) ? {
              ...(chaptersThemeData.link.color ? { color: chaptersThemeData.link.color } : {}),
              ...(chaptersThemeData.link.backgroundColor ? { backgroundColor: chaptersThemeData.link.backgroundColor } : {}),
              ...(chaptersThemeData.link.fontSize ? { fontSize: chaptersThemeData.link.fontSize } : {}),
              ...(chaptersThemeData.link.fontWeight ? { fontWeight: chaptersThemeData.link.fontWeight } : {}),
              ...(chaptersThemeData.link.fontFamily ? { fontFamily: chaptersThemeData.link.fontFamily } : {}),
              ...(chaptersThemeData.link.padding ? { padding: chaptersThemeData.link.padding } : {}),
              ...(chaptersThemeData.link.border ? { border: chaptersThemeData.link.border } : {}),
              ...(chaptersThemeData.link.borderRadius ? { borderRadius: chaptersThemeData.link.borderRadius } : {}),
              ...(chaptersThemeData.link.letterSpacing ? { letterSpacing: chaptersThemeData.link.letterSpacing } : {}),
            } : undefined}
          >
            {chaptersData?.link1 || "L’essentiel"}
          </a>
          <a
            href={"#programme"}
            style={chaptersThemeData?.link && Object.values(chaptersThemeData.link).some(v => v) ? {
              ...(chaptersThemeData.link.color ? { color: chaptersThemeData.link.color } : {}),
              ...(chaptersThemeData.link.backgroundColor ? { backgroundColor: chaptersThemeData.link.backgroundColor } : {}),
              ...(chaptersThemeData.link.fontSize ? { fontSize: chaptersThemeData.link.fontSize } : {}),
              ...(chaptersThemeData.link.fontWeight ? { fontWeight: chaptersThemeData.link.fontWeight } : {}),
              ...(chaptersThemeData.link.fontFamily ? { fontFamily: chaptersThemeData.link.fontFamily } : {}),
              ...(chaptersThemeData.link.padding ? { padding: chaptersThemeData.link.padding } : {}),
              ...(chaptersThemeData.link.border ? { border: chaptersThemeData.link.border } : {}),
              ...(chaptersThemeData.link.borderRadius ? { borderRadius: chaptersThemeData.link.borderRadius } : {}),
              ...(chaptersThemeData.link.letterSpacing ? { letterSpacing: chaptersThemeData.link.letterSpacing } : {}),
            } : undefined}
          >
            {chaptersData?.link2 || "Le parcours détaillé"}
          </a>
          <a
            href={"#organisation"}
            style={chaptersThemeData?.link && Object.values(chaptersThemeData.link).some(v => v) ? {
              ...(chaptersThemeData.link.color ? { color: chaptersThemeData.link.color } : {}),
              ...(chaptersThemeData.link.backgroundColor ? { backgroundColor: chaptersThemeData.link.backgroundColor } : {}),
              ...(chaptersThemeData.link.fontSize ? { fontSize: chaptersThemeData.link.fontSize } : {}),
              ...(chaptersThemeData.link.fontWeight ? { fontWeight: chaptersThemeData.link.fontWeight } : {}),
              ...(chaptersThemeData.link.fontFamily ? { fontFamily: chaptersThemeData.link.fontFamily } : {}),
              ...(chaptersThemeData.link.padding ? { padding: chaptersThemeData.link.padding } : {}),
              ...(chaptersThemeData.link.border ? { border: chaptersThemeData.link.border } : {}),
              ...(chaptersThemeData.link.borderRadius ? { borderRadius: chaptersThemeData.link.borderRadius } : {}),
              ...(chaptersThemeData.link.letterSpacing ? { letterSpacing: chaptersThemeData.link.letterSpacing } : {}),
            } : undefined}
          >
            {chaptersData?.link3 || "Votre confort"}
          </a>
          <a
            href={"#autres-voyages"}
            style={chaptersThemeData?.link && Object.values(chaptersThemeData.link).some(v => v) ? {
              ...(chaptersThemeData.link.color ? { color: chaptersThemeData.link.color } : {}),
              ...(chaptersThemeData.link.backgroundColor ? { backgroundColor: chaptersThemeData.link.backgroundColor } : {}),
              ...(chaptersThemeData.link.fontSize ? { fontSize: chaptersThemeData.link.fontSize } : {}),
              ...(chaptersThemeData.link.fontWeight ? { fontWeight: chaptersThemeData.link.fontWeight } : {}),
              ...(chaptersThemeData.link.fontFamily ? { fontFamily: chaptersThemeData.link.fontFamily } : {}),
              ...(chaptersThemeData.link.padding ? { padding: chaptersThemeData.link.padding } : {}),
              ...(chaptersThemeData.link.border ? { border: chaptersThemeData.link.border } : {}),
              ...(chaptersThemeData.link.borderRadius ? { borderRadius: chaptersThemeData.link.borderRadius } : {}),
              ...(chaptersThemeData.link.letterSpacing ? { letterSpacing: chaptersThemeData.link.letterSpacing } : {}),
            } : undefined}
          >
            {chaptersData?.link4 || "D’autres idées de voyage"}
          </a>
          <a
            href={chaptersData?.ctaUrl || "/creer-mon-voyage?envie=sources-gange"}
            style={chaptersThemeData?.ctaLink && Object.values(chaptersThemeData.ctaLink).some(v => v) ? {
              ...(chaptersThemeData.ctaLink.color ? { color: chaptersThemeData.ctaLink.color } : {}),
              ...(chaptersThemeData.ctaLink.backgroundColor ? { backgroundColor: chaptersThemeData.ctaLink.backgroundColor } : {}),
              ...(chaptersThemeData.ctaLink.fontSize ? { fontSize: chaptersThemeData.ctaLink.fontSize } : {}),
              ...(chaptersThemeData.ctaLink.fontWeight ? { fontWeight: chaptersThemeData.ctaLink.fontWeight } : {}),
              ...(chaptersThemeData.ctaLink.fontFamily ? { fontFamily: chaptersThemeData.ctaLink.fontFamily } : {}),
              ...(chaptersThemeData.ctaLink.padding ? { padding: chaptersThemeData.ctaLink.padding } : {}),
              ...(chaptersThemeData.ctaLink.border ? { border: chaptersThemeData.ctaLink.border } : {}),
              ...(chaptersThemeData.ctaLink.borderRadius ? { borderRadius: chaptersThemeData.ctaLink.borderRadius } : {}),
              ...(chaptersThemeData.ctaLink.letterSpacing ? { letterSpacing: chaptersThemeData.ctaLink.letterSpacing } : {}),
            } : undefined}
          >
            {chaptersData?.link5 || "Personnaliser ce voyage"}
          </a>
        </nav>
        <section
          className={"journey-highlights"}
          id={"moments"}
          style={highlightsThemeData?.section && Object.values(highlightsThemeData.section).some(v => v) ? {
            ...(highlightsThemeData.section.backgroundColor ? { backgroundColor: highlightsThemeData.section.backgroundColor } : {}),
            ...(highlightsThemeData.section.padding ? { padding: highlightsThemeData.section.padding } : {}),
            ...(highlightsThemeData.section.margin ? { margin: highlightsThemeData.section.margin } : {}),
            ...(highlightsThemeData.section.border ? { border: highlightsThemeData.section.border } : {}),
            ...(highlightsThemeData.section.borderRadius ? { borderRadius: highlightsThemeData.section.borderRadius } : {}),
            ...(highlightsThemeData.section.gap ? { gap: highlightsThemeData.section.gap } : {}),
            ...(highlightsThemeData.section.width ? { width: highlightsThemeData.section.width } : {}),
          } : undefined}
        >
          <div
            style={highlightsThemeData?.leftCol && Object.values(highlightsThemeData.leftCol).some(v => v) ? {
              ...(highlightsThemeData.leftCol.backgroundColor ? { backgroundColor: highlightsThemeData.leftCol.backgroundColor } : {}),
              ...(highlightsThemeData.leftCol.padding ? { padding: highlightsThemeData.leftCol.padding } : {}),
              ...(highlightsThemeData.leftCol.margin ? { margin: highlightsThemeData.leftCol.margin } : {}),
            } : undefined}
          >
            <p
              className={"eyebrow"}
              style={highlightsThemeData?.eyebrow && Object.values(highlightsThemeData.eyebrow).some(v => v) ? {
                ...(highlightsThemeData.eyebrow.color ? { color: highlightsThemeData.eyebrow.color } : {}),
                ...(highlightsThemeData.eyebrow.backgroundColor ? { backgroundColor: highlightsThemeData.eyebrow.backgroundColor } : {}),
                ...(highlightsThemeData.eyebrow.fontSize ? { fontSize: highlightsThemeData.eyebrow.fontSize } : {}),
                ...(highlightsThemeData.eyebrow.fontWeight ? { fontWeight: highlightsThemeData.eyebrow.fontWeight } : {}),
                ...(highlightsThemeData.eyebrow.fontFamily ? { fontFamily: highlightsThemeData.eyebrow.fontFamily } : {}),
                ...(highlightsThemeData.eyebrow.textAlign ? { textAlign: highlightsThemeData.eyebrow.textAlign as any } : {}),
                ...(highlightsThemeData.eyebrow.textTransform ? { textTransform: highlightsThemeData.eyebrow.textTransform as any } : {}),
                ...(highlightsThemeData.eyebrow.letterSpacing ? { letterSpacing: highlightsThemeData.eyebrow.letterSpacing } : {}),
                ...(highlightsThemeData.eyebrow.lineHeight ? { lineHeight: highlightsThemeData.eyebrow.lineHeight } : {}),
                ...(highlightsThemeData.eyebrow.margin ? { margin: highlightsThemeData.eyebrow.margin } : {}),
                ...(highlightsThemeData.eyebrow.padding ? { padding: highlightsThemeData.eyebrow.padding } : {}),
              } : undefined}
            >
              {highlightsData?.eyebrow || "LES MOMENTS DU VOYAGE"}
            </p>
            <h2
              style={highlightsThemeData?.title && Object.values(highlightsThemeData.title).some(v => v) ? {
                ...(highlightsThemeData.title.color ? { color: highlightsThemeData.title.color } : {}),
                ...(highlightsThemeData.title.backgroundColor ? { backgroundColor: highlightsThemeData.title.backgroundColor } : {}),
                ...(highlightsThemeData.title.fontSize ? { fontSize: highlightsThemeData.title.fontSize } : {}),
                ...(highlightsThemeData.title.fontWeight ? { fontWeight: highlightsThemeData.title.fontWeight } : {}),
                ...(highlightsThemeData.title.fontFamily ? { fontFamily: highlightsThemeData.title.fontFamily } : {}),
                ...(highlightsThemeData.title.textAlign ? { textAlign: highlightsThemeData.title.textAlign as any } : {}),
                ...(highlightsThemeData.title.textTransform ? { textTransform: highlightsThemeData.title.textTransform as any } : {}),
                ...(highlightsThemeData.title.letterSpacing ? { letterSpacing: highlightsThemeData.title.letterSpacing } : {}),
                ...(highlightsThemeData.title.lineHeight ? { lineHeight: highlightsThemeData.title.lineHeight } : {}),
                ...(highlightsThemeData.title.margin ? { margin: highlightsThemeData.title.margin } : {}),
                ...(highlightsThemeData.title.padding ? { padding: highlightsThemeData.title.padding } : {}),
              } : undefined}
            >
              {highlightsData?.title ? (
                highlightsData.title.includes('\n') ? (
                  highlightsData.title.split('\n').map((part: string, idx: number) => (
                    <span key={idx}>
                      {idx === 0 ? part : <em style={{ color: 'inherit' }}>{part}</em>}
                      {idx < highlightsData.title.split('\n').length - 1 && ' '}
                    </span>
                  ))
                ) : (
                  highlightsData.title
                )
              ) : (
                <>
                  {"Ce qui donne "}
                  <em style={{ color: 'inherit' }}>
                    {"son caractère au parcours."}
                  </em>
                </>
              )}
            </h2>
          </div>
          <ol
            style={highlightsThemeData?.list && Object.values(highlightsThemeData.list).some(v => v) ? {
              ...(highlightsThemeData.list.backgroundColor ? { backgroundColor: highlightsThemeData.list.backgroundColor } : {}),
              ...(highlightsThemeData.list.padding ? { padding: highlightsThemeData.list.padding } : {}),
              ...(highlightsThemeData.list.margin ? { margin: highlightsThemeData.list.margin } : {}),
              ...(highlightsThemeData.list.gap ? { gap: highlightsThemeData.list.gap } : {}),
            } : undefined}
          >
            {[
              {
                num: highlightsData?.item1Number || (highlightsData?.items && highlightsData.items[0]?.num) || (highlightsData?.items && highlightsData.items[0]?.number) || "01",
                text: highlightsData?.item1Text || (highlightsData?.items && highlightsData.items[0]?.title) || "Les rives du Gange à Rishikesh"
              },
              {
                num: highlightsData?.item2Number || (highlightsData?.items && highlightsData.items[1]?.num) || (highlightsData?.items && highlightsData.items[1]?.number) || "02",
                text: highlightsData?.item2Text || (highlightsData?.items && highlightsData.items[1]?.title) || "Les traditions vivantes de Haridwar"
              },
              {
                num: highlightsData?.item3Number || (highlightsData?.items && highlightsData.items[2]?.num) || (highlightsData?.items && highlightsData.items[2]?.number) || "03",
                text: highlightsData?.item3Text || (highlightsData?.items && highlightsData.items[2]?.title) || "Les ghats et les ruelles de Varanasi"
              }
            ].map((item, idx) => (
              <li
                key={idx}
                style={highlightsThemeData?.item && Object.values(highlightsThemeData.item).some(v => v) ? {
                  ...(highlightsThemeData.item.backgroundColor ? { backgroundColor: highlightsThemeData.item.backgroundColor } : {}),
                  ...(highlightsThemeData.item.padding ? { padding: highlightsThemeData.item.padding } : {}),
                  ...(highlightsThemeData.item.margin ? { margin: highlightsThemeData.item.margin } : {}),
                  ...(highlightsThemeData.item.border ? { border: highlightsThemeData.item.border } : {}),
                  ...(highlightsThemeData.item.borderRadius ? { borderRadius: highlightsThemeData.item.borderRadius } : {}),
                  ...(highlightsThemeData.item.gap ? { gap: highlightsThemeData.item.gap } : {}),
                } : undefined}
              >
                <span
                  style={highlightsThemeData?.itemNumber && Object.values(highlightsThemeData.itemNumber).some(v => v) ? {
                    ...(highlightsThemeData.itemNumber.color ? { color: highlightsThemeData.itemNumber.color } : {}),
                    ...(highlightsThemeData.itemNumber.fontSize ? { fontSize: highlightsThemeData.itemNumber.fontSize } : {}),
                    ...(highlightsThemeData.itemNumber.fontWeight ? { fontWeight: highlightsThemeData.itemNumber.fontWeight } : {}),
                    ...(highlightsThemeData.itemNumber.fontFamily ? { fontFamily: highlightsThemeData.itemNumber.fontFamily } : {}),
                    ...(highlightsThemeData.itemNumber.letterSpacing ? { letterSpacing: highlightsThemeData.itemNumber.letterSpacing } : {}),
                    ...(highlightsThemeData.itemNumber.margin ? { margin: highlightsThemeData.itemNumber.margin } : {}),
                    ...(highlightsThemeData.itemNumber.padding ? { padding: highlightsThemeData.itemNumber.padding } : {}),
                  } : undefined}
                >
                  {item.num}
                </span>
                <h3
                  style={highlightsThemeData?.itemTitle && Object.values(highlightsThemeData.itemTitle).some(v => v) ? {
                    ...(highlightsThemeData.itemTitle.color ? { color: highlightsThemeData.itemTitle.color } : {}),
                    ...(highlightsThemeData.itemTitle.fontSize ? { fontSize: highlightsThemeData.itemTitle.fontSize } : {}),
                    ...(highlightsThemeData.itemTitle.fontWeight ? { fontWeight: highlightsThemeData.itemTitle.fontWeight } : {}),
                    ...(highlightsThemeData.itemTitle.fontFamily ? { fontFamily: highlightsThemeData.itemTitle.fontFamily } : {}),
                    ...(highlightsThemeData.itemTitle.letterSpacing ? { letterSpacing: highlightsThemeData.itemTitle.letterSpacing } : {}),
                    ...(highlightsThemeData.itemTitle.lineHeight ? { lineHeight: highlightsThemeData.itemTitle.lineHeight } : {}),
                    ...(highlightsThemeData.itemTitle.margin ? { margin: highlightsThemeData.itemTitle.margin } : {}),
                    ...(highlightsThemeData.itemTitle.padding ? { padding: highlightsThemeData.itemTitle.padding } : {}),
                  } : undefined}
                >
                  {item.text}
                </h3>
              </li>
            ))}
          </ol>
        </section>
        <section
          className={"page-text section"}
          style={filVoyageThemeData?.section && Object.values(filVoyageThemeData.section).some(v => v) ? {
            ...(filVoyageThemeData.section.backgroundColor ? { backgroundColor: filVoyageThemeData.section.backgroundColor } : {}),
            ...(filVoyageThemeData.section.padding ? { padding: filVoyageThemeData.section.padding } : {}),
            ...(filVoyageThemeData.section.margin ? { margin: filVoyageThemeData.section.margin } : {}),
            ...(filVoyageThemeData.section.border ? { border: filVoyageThemeData.section.border } : {}),
            ...(filVoyageThemeData.section.borderRadius ? { borderRadius: filVoyageThemeData.section.borderRadius } : {}),
            ...(filVoyageThemeData.section.gap ? { gap: filVoyageThemeData.section.gap } : {}),
            ...(filVoyageThemeData.section.width ? { width: filVoyageThemeData.section.width } : {}),
          } : undefined}
        >
          <h2
            style={filVoyageThemeData?.title && Object.values(filVoyageThemeData.title).some(v => v) ? {
              ...(filVoyageThemeData.title.color ? { color: filVoyageThemeData.title.color } : {}),
              ...(filVoyageThemeData.title.backgroundColor ? { backgroundColor: filVoyageThemeData.title.backgroundColor } : {}),
              ...(filVoyageThemeData.title.fontSize ? { fontSize: filVoyageThemeData.title.fontSize } : {}),
              ...(filVoyageThemeData.title.fontWeight ? { fontWeight: filVoyageThemeData.title.fontWeight } : {}),
              ...(filVoyageThemeData.title.fontFamily ? { fontFamily: filVoyageThemeData.title.fontFamily } : {}),
              ...(filVoyageThemeData.title.textAlign ? { textAlign: filVoyageThemeData.title.textAlign as any } : {}),
              ...(filVoyageThemeData.title.letterSpacing ? { letterSpacing: filVoyageThemeData.title.letterSpacing } : {}),
              ...(filVoyageThemeData.title.lineHeight ? { lineHeight: filVoyageThemeData.title.lineHeight } : {}),
              ...(filVoyageThemeData.title.margin ? { margin: filVoyageThemeData.title.margin } : {}),
              ...(filVoyageThemeData.title.padding ? { padding: filVoyageThemeData.title.padding } : {}),
            } : undefined}
          >
            {filVoyageData?.title || "L’esprit du voyage."}
          </h2>
          <div
            style={filVoyageThemeData?.contentCol && Object.values(filVoyageThemeData.contentCol).some(v => v) ? {
              ...(filVoyageThemeData.contentCol.backgroundColor ? { backgroundColor: filVoyageThemeData.contentCol.backgroundColor } : {}),
              ...(filVoyageThemeData.contentCol.padding ? { padding: filVoyageThemeData.contentCol.padding } : {}),
              ...(filVoyageThemeData.contentCol.margin ? { margin: filVoyageThemeData.contentCol.margin } : {}),
            } : undefined}
          >
            <p
              style={filVoyageThemeData?.route && Object.values(filVoyageThemeData.route).some(v => v) ? {
                ...(filVoyageThemeData.route.color ? { color: filVoyageThemeData.route.color } : {}),
                ...(filVoyageThemeData.route.backgroundColor ? { backgroundColor: filVoyageThemeData.route.backgroundColor } : {}),
                ...(filVoyageThemeData.route.fontSize ? { fontSize: filVoyageThemeData.route.fontSize } : {}),
                ...(filVoyageThemeData.route.fontWeight ? { fontWeight: filVoyageThemeData.route.fontWeight } : {}),
                ...(filVoyageThemeData.route.fontFamily ? { fontFamily: filVoyageThemeData.route.fontFamily } : {}),
                ...(filVoyageThemeData.route.letterSpacing ? { letterSpacing: filVoyageThemeData.route.letterSpacing } : {}),
                ...(filVoyageThemeData.route.lineHeight ? { lineHeight: filVoyageThemeData.route.lineHeight } : {}),
                ...(filVoyageThemeData.route.margin ? { margin: filVoyageThemeData.route.margin } : {}),
                ...(filVoyageThemeData.route.padding ? { padding: filVoyageThemeData.route.padding } : {}),
              } : undefined}
            >
              {filVoyageData?.desc1 || filVoyageData?.route || "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment."}
            </p>
            <p
              style={filVoyageThemeData?.desc && Object.values(filVoyageThemeData.desc).some(v => v) ? {
                ...(filVoyageThemeData.desc.color ? { color: filVoyageThemeData.desc.color } : {}),
                ...(filVoyageThemeData.desc.backgroundColor ? { backgroundColor: filVoyageThemeData.desc.backgroundColor } : {}),
                ...(filVoyageThemeData.desc.fontSize ? { fontSize: filVoyageThemeData.desc.fontSize } : {}),
                ...(filVoyageThemeData.desc.fontWeight ? { fontWeight: filVoyageThemeData.desc.fontWeight } : {}),
                ...(filVoyageThemeData.desc.fontFamily ? { fontFamily: filVoyageThemeData.desc.fontFamily } : {}),
                ...(filVoyageThemeData.desc.letterSpacing ? { letterSpacing: filVoyageThemeData.desc.letterSpacing } : {}),
                ...(filVoyageThemeData.desc.lineHeight ? { lineHeight: filVoyageThemeData.desc.lineHeight } : {}),
                ...(filVoyageThemeData.desc.margin ? { margin: filVoyageThemeData.desc.margin } : {}),
                ...(filVoyageThemeData.desc.padding ? { padding: filVoyageThemeData.desc.padding } : {}),
              } : undefined}
            >
              {filVoyageData?.desc2 || filVoyageData?.desc || "Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues."}
            </p>
          </div>
        </section>
        <section
          className={"page-text section"}
          style={rythmeThemeData?.section && Object.values(rythmeThemeData.section).some(v => v) ? {
            ...(rythmeThemeData.section.backgroundColor ? { backgroundColor: rythmeThemeData.section.backgroundColor } : {}),
            ...(rythmeThemeData.section.padding ? { padding: rythmeThemeData.section.padding } : {}),
            ...(rythmeThemeData.section.margin ? { margin: rythmeThemeData.section.margin } : {}),
            ...(rythmeThemeData.section.border ? { border: rythmeThemeData.section.border } : {}),
            ...(rythmeThemeData.section.borderRadius ? { borderRadius: rythmeThemeData.section.borderRadius } : {}),
            ...(rythmeThemeData.section.gap ? { gap: rythmeThemeData.section.gap } : {}),
            ...(rythmeThemeData.section.width ? { width: rythmeThemeData.section.width } : {}),
          } : undefined}
        >
          <div
            style={rythmeThemeData?.leftCol && Object.values(rythmeThemeData.leftCol).some(v => v) ? {
              ...(rythmeThemeData.leftCol.backgroundColor ? { backgroundColor: rythmeThemeData.leftCol.backgroundColor } : {}),
              ...(rythmeThemeData.leftCol.padding ? { padding: rythmeThemeData.leftCol.padding } : {}),
              ...(rythmeThemeData.leftCol.margin ? { margin: rythmeThemeData.leftCol.margin } : {}),
            } : undefined}
          >
            <p
              className={"eyebrow"}
              style={rythmeThemeData?.eyebrow && Object.values(rythmeThemeData.eyebrow).some(v => v) ? {
                ...(rythmeThemeData.eyebrow.color ? { color: rythmeThemeData.eyebrow.color } : {}),
                ...(rythmeThemeData.eyebrow.backgroundColor ? { backgroundColor: rythmeThemeData.eyebrow.backgroundColor } : {}),
                ...(rythmeThemeData.eyebrow.fontSize ? { fontSize: rythmeThemeData.eyebrow.fontSize } : {}),
                ...(rythmeThemeData.eyebrow.fontWeight ? { fontWeight: rythmeThemeData.eyebrow.fontWeight } : {}),
                ...(rythmeThemeData.eyebrow.fontFamily ? { fontFamily: rythmeThemeData.eyebrow.fontFamily } : {}),
                ...(rythmeThemeData.eyebrow.textAlign ? { textAlign: rythmeThemeData.eyebrow.textAlign as any } : {}),
                ...(rythmeThemeData.eyebrow.textTransform ? { textTransform: rythmeThemeData.eyebrow.textTransform as any } : {}),
                ...(rythmeThemeData.eyebrow.letterSpacing ? { letterSpacing: rythmeThemeData.eyebrow.letterSpacing } : {}),
                ...(rythmeThemeData.eyebrow.lineHeight ? { lineHeight: rythmeThemeData.eyebrow.lineHeight } : {}),
                ...(rythmeThemeData.eyebrow.margin ? { margin: rythmeThemeData.eyebrow.margin } : {}),
                ...(rythmeThemeData.eyebrow.padding ? { padding: rythmeThemeData.eyebrow.padding } : {}),
              } : undefined}
            >
              {rythmeData?.eyebrow || "LE RYTHME DE CE PARCOURS"}
            </p>
            <h2
              style={rythmeThemeData?.title && Object.values(rythmeThemeData.title).some(v => v) ? {
                ...(rythmeThemeData.title.color ? { color: rythmeThemeData.title.color } : {}),
                ...(rythmeThemeData.title.backgroundColor ? { backgroundColor: rythmeThemeData.title.backgroundColor } : {}),
                ...(rythmeThemeData.title.fontSize ? { fontSize: rythmeThemeData.title.fontSize } : {}),
                ...(rythmeThemeData.title.fontWeight ? { fontWeight: rythmeThemeData.title.fontWeight } : {}),
                ...(rythmeThemeData.title.fontFamily ? { fontFamily: rythmeThemeData.title.fontFamily } : {}),
                ...(rythmeThemeData.title.textAlign ? { textAlign: rythmeThemeData.title.textAlign as any } : {}),
                ...(rythmeThemeData.title.letterSpacing ? { letterSpacing: rythmeThemeData.title.letterSpacing } : {}),
                ...(rythmeThemeData.title.lineHeight ? { lineHeight: rythmeThemeData.title.lineHeight } : {}),
                ...(rythmeThemeData.title.margin ? { margin: rythmeThemeData.title.margin } : {}),
                ...(rythmeThemeData.title.padding ? { padding: rythmeThemeData.title.padding } : {}),
              } : undefined}
            >
              {rythmeData?.title || "Suivre un fleuve, traverser des cultures"}
            </h2>
          </div>
          <div
            style={rythmeThemeData?.contentCol && Object.values(rythmeThemeData.contentCol).some(v => v) ? {
              ...(rythmeThemeData.contentCol.backgroundColor ? { backgroundColor: rythmeThemeData.contentCol.backgroundColor } : {}),
              ...(rythmeThemeData.contentCol.padding ? { padding: rythmeThemeData.contentCol.padding } : {}),
              ...(rythmeThemeData.contentCol.margin ? { margin: rythmeThemeData.contentCol.margin } : {}),
            } : undefined}
          >
            <p
              style={rythmeThemeData?.desc1 && Object.values(rythmeThemeData.desc1).some(v => v) ? {
                ...(rythmeThemeData.desc1.color ? { color: rythmeThemeData.desc1.color } : {}),
                ...(rythmeThemeData.desc1.backgroundColor ? { backgroundColor: rythmeThemeData.desc1.backgroundColor } : {}),
                ...(rythmeThemeData.desc1.fontSize ? { fontSize: rythmeThemeData.desc1.fontSize } : {}),
                ...(rythmeThemeData.desc1.fontWeight ? { fontWeight: rythmeThemeData.desc1.fontWeight } : {}),
                ...(rythmeThemeData.desc1.fontFamily ? { fontFamily: rythmeThemeData.desc1.fontFamily } : {}),
                ...(rythmeThemeData.desc1.letterSpacing ? { letterSpacing: rythmeThemeData.desc1.letterSpacing } : {}),
                ...(rythmeThemeData.desc1.lineHeight ? { lineHeight: rythmeThemeData.desc1.lineHeight } : {}),
                ...(rythmeThemeData.desc1.margin ? { margin: rythmeThemeData.desc1.margin } : {}),
                ...(rythmeThemeData.desc1.padding ? { padding: rythmeThemeData.desc1.padding } : {}),
              } : undefined}
            >
              {rythmeData?.desc1 || "Les liaisons entre Varanasi, Patna et Kolkata se définissent avec soin. Nous distinguons le temps consacré aux villes de celui nécessaire aux transports."}
            </p>
            <p
              style={rythmeThemeData?.desc2 && Object.values(rythmeThemeData.desc2).some(v => v) ? {
                ...(rythmeThemeData.desc2.color ? { color: rythmeThemeData.desc2.color } : {}),
                ...(rythmeThemeData.desc2.backgroundColor ? { backgroundColor: rythmeThemeData.desc2.backgroundColor } : {}),
                ...(rythmeThemeData.desc2.fontSize ? { fontSize: rythmeThemeData.desc2.fontSize } : {}),
                ...(rythmeThemeData.desc2.fontWeight ? { fontWeight: rythmeThemeData.desc2.fontWeight } : {}),
                ...(rythmeThemeData.desc2.fontFamily ? { fontFamily: rythmeThemeData.desc2.fontFamily } : {}),
                ...(rythmeThemeData.desc2.letterSpacing ? { letterSpacing: rythmeThemeData.desc2.letterSpacing } : {}),
                ...(rythmeThemeData.desc2.lineHeight ? { lineHeight: rythmeThemeData.desc2.lineHeight } : {}),
                ...(rythmeThemeData.desc2.margin ? { margin: rythmeThemeData.desc2.margin } : {}),
                ...(rythmeThemeData.desc2.padding ? { padding: rythmeThemeData.desc2.padding } : {}),
              } : undefined}
            >
              {rythmeData?.desc2 || "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."}
            </p>
          </div>
        </section>
        <aside
          className={"journey-reading"}
          aria-label={"Préparer ce parcours"}
          style={adviceThemeData?.section && Object.values(adviceThemeData.section).some(v => v) ? {
            ...(adviceThemeData.section.backgroundColor ? { backgroundColor: adviceThemeData.section.backgroundColor } : {}),
            ...(adviceThemeData.section.padding ? { padding: adviceThemeData.section.padding } : {}),
            ...(adviceThemeData.section.margin ? { margin: adviceThemeData.section.margin } : {}),
            ...(adviceThemeData.section.border ? { border: adviceThemeData.section.border } : {}),
            ...(adviceThemeData.section.borderRadius ? { borderRadius: adviceThemeData.section.borderRadius } : {}),
            ...(adviceThemeData.section.gap ? { gap: adviceThemeData.section.gap } : {}),
            ...(adviceThemeData.section.width ? { width: adviceThemeData.section.width } : {}),
          } : undefined}
        >
          <span
            className={"eyebrow"}
            style={adviceThemeData?.eyebrow && Object.values(adviceThemeData.eyebrow).some(v => v) ? {
              ...(adviceThemeData.eyebrow.color ? { color: adviceThemeData.eyebrow.color } : {}),
              ...(adviceThemeData.eyebrow.backgroundColor ? { backgroundColor: adviceThemeData.eyebrow.backgroundColor } : {}),
              ...(adviceThemeData.eyebrow.fontSize ? { fontSize: adviceThemeData.eyebrow.fontSize } : {}),
              ...(adviceThemeData.eyebrow.fontWeight ? { fontWeight: adviceThemeData.eyebrow.fontWeight } : {}),
              ...(adviceThemeData.eyebrow.fontFamily ? { fontFamily: adviceThemeData.eyebrow.fontFamily } : {}),
              ...(adviceThemeData.eyebrow.textAlign ? { textAlign: adviceThemeData.eyebrow.textAlign as any } : {}),
              ...(adviceThemeData.eyebrow.textTransform ? { textTransform: adviceThemeData.eyebrow.textTransform as any } : {}),
              ...(adviceThemeData.eyebrow.letterSpacing ? { letterSpacing: adviceThemeData.eyebrow.letterSpacing } : {}),
              ...(adviceThemeData.eyebrow.lineHeight ? { lineHeight: adviceThemeData.eyebrow.lineHeight } : {}),
              ...(adviceThemeData.eyebrow.margin ? { margin: adviceThemeData.eyebrow.margin } : {}),
              ...(adviceThemeData.eyebrow.padding ? { padding: adviceThemeData.eyebrow.padding } : {}),
            } : undefined}
          >
            {adviceData?.eyebrow || "POUR PRÉPARER CE PARCOURS"}
          </span>
          <p
            style={adviceThemeData?.desc && Object.values(adviceThemeData.desc).some(v => v) ? {
              ...(adviceThemeData.desc.color ? { color: adviceThemeData.desc.color } : {}),
              ...(adviceThemeData.desc.backgroundColor ? { backgroundColor: adviceThemeData.desc.backgroundColor } : {}),
              ...(adviceThemeData.desc.fontSize ? { fontSize: adviceThemeData.desc.fontSize } : {}),
              ...(adviceThemeData.desc.fontWeight ? { fontWeight: adviceThemeData.desc.fontWeight } : {}),
              ...(adviceThemeData.desc.fontFamily ? { fontFamily: adviceThemeData.desc.fontFamily } : {}),
              ...(adviceThemeData.desc.letterSpacing ? { letterSpacing: adviceThemeData.desc.letterSpacing } : {}),
              ...(adviceThemeData.desc.lineHeight ? { lineHeight: adviceThemeData.desc.lineHeight } : {}),
              ...(adviceThemeData.desc.margin ? { margin: adviceThemeData.desc.margin } : {}),
              ...(adviceThemeData.desc.padding ? { padding: adviceThemeData.desc.padding } : {}),
              ...(adviceThemeData.desc.maxWidth ? { maxWidth: adviceThemeData.desc.maxWidth } : {}),
            } : undefined}
          >
            {adviceData?.desc || "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition."}
          </p>
          <nav
            aria-label={"Conseils pour ce voyage"}
            style={adviceThemeData?.nav && Object.values(adviceThemeData.nav).some(v => v) ? {
              ...(adviceThemeData.nav.backgroundColor ? { backgroundColor: adviceThemeData.nav.backgroundColor } : {}),
              ...(adviceThemeData.nav.margin ? { margin: adviceThemeData.nav.margin } : {}),
              ...(adviceThemeData.nav.padding ? { padding: adviceThemeData.nav.padding } : {}),
              ...(adviceThemeData.nav.gap ? { gap: adviceThemeData.nav.gap } : {}),
            } : undefined}
          >
            <a
              href={adviceData?.link1Url || "/quand-partir-inde"}
              style={adviceThemeData?.link && Object.values(adviceThemeData.link).some(v => v) ? {
                ...(adviceThemeData.link.color ? { color: adviceThemeData.link.color } : {}),
                ...(adviceThemeData.link.backgroundColor ? { backgroundColor: adviceThemeData.link.backgroundColor } : {}),
                ...(adviceThemeData.link.fontSize ? { fontSize: adviceThemeData.link.fontSize } : {}),
                ...(adviceThemeData.link.fontWeight ? { fontWeight: adviceThemeData.link.fontWeight } : {}),
                ...(adviceThemeData.link.fontFamily ? { fontFamily: adviceThemeData.link.fontFamily } : {}),
                ...(adviceThemeData.link.letterSpacing ? { letterSpacing: adviceThemeData.link.letterSpacing } : {}),
                ...(adviceThemeData.link.lineHeight ? { lineHeight: adviceThemeData.link.lineHeight } : {}),
                ...(adviceThemeData.link.margin ? { margin: adviceThemeData.link.margin } : {}),
                ...(adviceThemeData.link.padding ? { padding: adviceThemeData.link.padding } : {}),
              } : undefined}
            >
              {adviceData?.link1Text || "Choisir la saison"}
            </a>
            <a
              href={adviceData?.link2Url || "/voyage-chauffeur"}
              style={adviceThemeData?.link && Object.values(adviceThemeData.link).some(v => v) ? {
                ...(adviceThemeData.link.color ? { color: adviceThemeData.link.color } : {}),
                ...(adviceThemeData.link.backgroundColor ? { backgroundColor: adviceThemeData.link.backgroundColor } : {}),
                ...(adviceThemeData.link.fontSize ? { fontSize: adviceThemeData.link.fontSize } : {}),
                ...(adviceThemeData.link.fontWeight ? { fontWeight: adviceThemeData.link.fontWeight } : {}),
                ...(adviceThemeData.link.fontFamily ? { fontFamily: adviceThemeData.link.fontFamily } : {}),
                ...(adviceThemeData.link.letterSpacing ? { letterSpacing: adviceThemeData.link.letterSpacing } : {}),
                ...(adviceThemeData.link.lineHeight ? { lineHeight: adviceThemeData.link.lineHeight } : {}),
                ...(adviceThemeData.link.margin ? { margin: adviceThemeData.link.margin } : {}),
                ...(adviceThemeData.link.padding ? { padding: adviceThemeData.link.padding } : {}),
              } : undefined}
            >
              {adviceData?.link2Text || "Comprendre l’accompagnement"}
            </a>
            <a
              href={adviceData?.link3Url || "/conseils-pratiques"}
              style={adviceThemeData?.link && Object.values(adviceThemeData.link).some(v => v) ? {
                ...(adviceThemeData.link.color ? { color: adviceThemeData.link.color } : {}),
                ...(adviceThemeData.link.backgroundColor ? { backgroundColor: adviceThemeData.link.backgroundColor } : {}),
                ...(adviceThemeData.link.fontSize ? { fontSize: adviceThemeData.link.fontSize } : {}),
                ...(adviceThemeData.link.fontWeight ? { fontWeight: adviceThemeData.link.fontWeight } : {}),
                ...(adviceThemeData.link.fontFamily ? { fontFamily: adviceThemeData.link.fontFamily } : {}),
                ...(adviceThemeData.link.letterSpacing ? { letterSpacing: adviceThemeData.link.letterSpacing } : {}),
                ...(adviceThemeData.link.lineHeight ? { lineHeight: adviceThemeData.link.lineHeight } : {}),
                ...(adviceThemeData.link.margin ? { margin: adviceThemeData.link.margin } : {}),
                ...(adviceThemeData.link.padding ? { padding: adviceThemeData.link.padding } : {}),
              } : undefined}
            >
              {adviceData?.link3Text || "Préparer le départ"}
            </a>
          </nav>
        </aside>
        {(() => {
          const prog = {
            eyebrow: programmeData?.eyebrow || DEFAULT_PROGRAMME.eyebrow,
            title: programmeData?.title || "Un fil conducteur. ",
            titleEm: programmeData?.titleEm || programmeData?.titleHighlight || "Votre liberté.",
            desc: programmeData?.desc || DEFAULT_PROGRAMME.desc,
            ctaText: programmeData?.ctaText,
            ctaLink: programmeData?.ctaLink,
            days: (programmeData?.days && programmeData.days.length > 0)
              ? programmeData.days
              : (programmeData?.steps && programmeData.steps.length > 0)
                ? programmeData.steps.map((s: any) => ({ dayNumber: s.num || s.dayNumber, title: s.title, desc: s.desc, night: s.night }))
                : [
                    { dayNumber: "01", title: "Varanasi", desc: "Commencer par les ghats et les quartiers anciens, avec du temps pour regarder la ville vivre." },
                    { dayNumber: "02", title: "Patna & le Bihar", desc: "Organiser les étapes selon vos intérêts pour l’histoire, les musées et les sites bouddhiques." },
                    { dayNumber: "03", title: "Kolkata", desc: "Découvrir le patrimoine, les marchés et la cuisine bengalie avec un accompagnement local. Les trajets se répartissent entre route, train et avion selon le programme." }
                  ]
          };

          return (
            <section
              className={"section day-programme"}
              id={"programme"}
              style={programmeThemeData?.section && Object.values(programmeThemeData.section).some(v => v) ? {
                ...(programmeThemeData.section.backgroundColor ? { backgroundColor: programmeThemeData.section.backgroundColor } : {}),
                ...(programmeThemeData.section.padding ? { padding: programmeThemeData.section.padding } : {}),
                ...(programmeThemeData.section.margin ? { margin: programmeThemeData.section.margin } : {}),
                ...(programmeThemeData.section.border ? { border: programmeThemeData.section.border } : {}),
                ...(programmeThemeData.section.borderRadius ? { borderRadius: programmeThemeData.section.borderRadius } : {}),
                ...(programmeThemeData.section.gap ? { gap: programmeThemeData.section.gap } : {}),
                ...(programmeThemeData.section.width ? { width: programmeThemeData.section.width } : {}),
              } : undefined}
            >
              <div
                style={programmeThemeData?.leftCol && Object.values(programmeThemeData.leftCol).some(v => v) ? {
                  ...(programmeThemeData.leftCol.backgroundColor ? { backgroundColor: programmeThemeData.leftCol.backgroundColor } : {}),
                  ...(programmeThemeData.leftCol.margin ? { margin: programmeThemeData.leftCol.margin } : {}),
                  ...(programmeThemeData.leftCol.padding ? { padding: programmeThemeData.leftCol.padding } : {}),
                } : undefined}
              >
                <p
                  className={"eyebrow"}
                  style={programmeThemeData?.eyebrow && Object.values(programmeThemeData.eyebrow).some(v => v) ? {
                    ...(programmeThemeData.eyebrow.color ? { color: programmeThemeData.eyebrow.color } : {}),
                    ...(programmeThemeData.eyebrow.backgroundColor ? { backgroundColor: programmeThemeData.eyebrow.backgroundColor } : {}),
                    ...(programmeThemeData.eyebrow.fontSize ? { fontSize: programmeThemeData.eyebrow.fontSize } : {}),
                    ...(programmeThemeData.eyebrow.fontWeight ? { fontWeight: programmeThemeData.eyebrow.fontWeight } : {}),
                    ...(programmeThemeData.eyebrow.fontFamily ? { fontFamily: programmeThemeData.eyebrow.fontFamily } : {}),
                    ...(programmeThemeData.eyebrow.textAlign ? { textAlign: programmeThemeData.eyebrow.textAlign as any } : {}),
                    ...(programmeThemeData.eyebrow.textTransform ? { textTransform: programmeThemeData.eyebrow.textTransform as any } : {}),
                    ...(programmeThemeData.eyebrow.letterSpacing ? { letterSpacing: programmeThemeData.eyebrow.letterSpacing } : {}),
                    ...(programmeThemeData.eyebrow.lineHeight ? { lineHeight: programmeThemeData.eyebrow.lineHeight } : {}),
                    ...(programmeThemeData.eyebrow.margin ? { margin: programmeThemeData.eyebrow.margin } : {}),
                    ...(programmeThemeData.eyebrow.padding ? { padding: programmeThemeData.eyebrow.padding } : {}),
                  } : undefined}
                >
                  {prog.eyebrow}
                </p>
                <h2
                  style={programmeThemeData?.title && Object.values(programmeThemeData.title).some(v => v) ? {
                    ...(programmeThemeData.title.color ? { color: programmeThemeData.title.color } : {}),
                    ...(programmeThemeData.title.backgroundColor ? { backgroundColor: programmeThemeData.title.backgroundColor } : {}),
                    ...(programmeThemeData.title.fontSize ? { fontSize: programmeThemeData.title.fontSize } : {}),
                    ...(programmeThemeData.title.fontWeight ? { fontWeight: programmeThemeData.title.fontWeight } : {}),
                    ...(programmeThemeData.title.fontFamily ? { fontFamily: programmeThemeData.title.fontFamily } : {}),
                    ...(programmeThemeData.title.textAlign ? { textAlign: programmeThemeData.title.textAlign as any } : {}),
                    ...(programmeThemeData.title.letterSpacing ? { letterSpacing: programmeThemeData.title.letterSpacing } : {}),
                    ...(programmeThemeData.title.lineHeight ? { lineHeight: programmeThemeData.title.lineHeight } : {}),
                    ...(programmeThemeData.title.margin ? { margin: programmeThemeData.title.margin } : {}),
                    ...(programmeThemeData.title.padding ? { padding: programmeThemeData.title.padding } : {}),
                  } : undefined}
                >
                  {prog.title}
                  {prog.titleEm && (
                    <em style={{ color: 'inherit' }}>
                      {prog.titleEm}
                    </em>
                  )}
                </h2>
                {prog.desc && (
                  <p style={{ margin: "0 0 20px", color: programmeThemeData?.dayDesc?.color || "#424e46", fontSize: "15px", lineHeight: "1.7" }}>
                    {prog.desc}
                  </p>
                )}
                {prog.ctaText && (
                  <a
                    className={"text-link"}
                    href={prog.ctaLink || "#"}
                    style={programmeThemeData?.cta && Object.values(programmeThemeData.cta).some(v => v) ? {
                      ...(programmeThemeData.cta.color ? { color: programmeThemeData.cta.color } : {}),
                      ...(programmeThemeData.cta.backgroundColor ? { backgroundColor: programmeThemeData.cta.backgroundColor } : {}),
                      ...(programmeThemeData.cta.fontSize ? { fontSize: programmeThemeData.cta.fontSize } : {}),
                      ...(programmeThemeData.cta.fontWeight ? { fontWeight: programmeThemeData.cta.fontWeight } : {}),
                      ...(programmeThemeData.cta.fontFamily ? { fontFamily: programmeThemeData.cta.fontFamily } : {}),
                      ...(programmeThemeData.cta.letterSpacing ? { letterSpacing: programmeThemeData.cta.letterSpacing } : {}),
                      ...(programmeThemeData.cta.lineHeight ? { lineHeight: programmeThemeData.cta.lineHeight } : {}),
                      ...(programmeThemeData.cta.margin ? { margin: programmeThemeData.cta.margin } : {}),
                      ...(programmeThemeData.cta.padding ? { padding: programmeThemeData.cta.padding } : {}),
                    } : undefined}
                  >
                    {prog.ctaText}
                  </a>
                )}
                <nav
                  className={"route-index"}
                  aria-label={"Les étapes du parcours"}
                  style={programmeThemeData?.nav && Object.values(programmeThemeData.nav).some(v => v) ? {
                    ...(programmeThemeData.nav.backgroundColor ? { backgroundColor: programmeThemeData.nav.backgroundColor } : {}),
                    ...(programmeThemeData.nav.margin ? { margin: programmeThemeData.nav.margin } : {}),
                    ...(programmeThemeData.nav.padding ? { padding: programmeThemeData.nav.padding } : {}),
                  } : undefined}
                >
                  {prog.days.map((item: any, idx: number) => {
                    const num = item.dayNumber || (idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`);
                    return (
                      <a
                        key={`idx-${idx}`}
                        href={`#etape-${idx + 1}`}
                        style={programmeThemeData?.navItem && Object.values(programmeThemeData.navItem).some(v => v) ? {
                          ...(programmeThemeData.navItem.color ? { color: programmeThemeData.navItem.color } : {}),
                          ...(programmeThemeData.navItem.backgroundColor ? { backgroundColor: programmeThemeData.navItem.backgroundColor } : {}),
                          ...(programmeThemeData.navItem.fontSize ? { fontSize: programmeThemeData.navItem.fontSize } : {}),
                          ...(programmeThemeData.navItem.fontWeight ? { fontWeight: programmeThemeData.navItem.fontWeight } : {}),
                          ...(programmeThemeData.navItem.fontFamily ? { fontFamily: programmeThemeData.navItem.fontFamily } : {}),
                          ...(programmeThemeData.navItem.margin ? { margin: programmeThemeData.navItem.margin } : {}),
                          ...(programmeThemeData.navItem.padding ? { padding: programmeThemeData.navItem.padding } : {}),
                        } : undefined}
                      >
                        <span
                          style={programmeThemeData?.navItemNumber && Object.values(programmeThemeData.navItemNumber).some(v => v) ? {
                            ...(programmeThemeData.navItemNumber.color ? { color: programmeThemeData.navItemNumber.color } : {}),
                            ...(programmeThemeData.navItemNumber.fontSize ? { fontSize: programmeThemeData.navItemNumber.fontSize } : {}),
                            ...(programmeThemeData.navItemNumber.fontWeight ? { fontWeight: programmeThemeData.navItemNumber.fontWeight } : {}),
                          } : undefined}
                        >
                          {num}
                        </span>
                        {item.title}
                      </a>
                    );
                  })}
                </nav>
              </div>
              <div
                style={programmeThemeData?.rightCol && Object.values(programmeThemeData.rightCol).some(v => v) ? {
                  ...(programmeThemeData.rightCol.backgroundColor ? { backgroundColor: programmeThemeData.rightCol.backgroundColor } : {}),
                  ...(programmeThemeData.rightCol.margin ? { margin: programmeThemeData.rightCol.margin } : {}),
                  ...(programmeThemeData.rightCol.padding ? { padding: programmeThemeData.rightCol.padding } : {}),
                } : undefined}
              >
                {prog.days.map((item: any, idx: number) => {
                  const num = item.dayNumber || (idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`);
                  return (
                    <details
                      key={`etape-${idx + 1}`}
                      open={idx === 0}
                      id={`etape-${idx + 1}`}
                      style={programmeThemeData?.dayItem && Object.values(programmeThemeData.dayItem).some(v => v) ? {
                        ...(programmeThemeData.dayItem.backgroundColor ? { backgroundColor: programmeThemeData.dayItem.backgroundColor } : {}),
                        ...(programmeThemeData.dayItem.margin ? { margin: programmeThemeData.dayItem.margin } : {}),
                        ...(programmeThemeData.dayItem.padding ? { padding: programmeThemeData.dayItem.padding } : {}),
                        ...(programmeThemeData.dayItem.border ? { border: programmeThemeData.dayItem.border } : {}),
                        ...(programmeThemeData.dayItem.borderRadius ? { borderRadius: programmeThemeData.dayItem.borderRadius } : {}),
                      } : undefined}
                    >
                      <summary
                        style={programmeThemeData?.daySummary && Object.values(programmeThemeData.daySummary).some(v => v) ? {
                          ...(programmeThemeData.daySummary.backgroundColor ? { backgroundColor: programmeThemeData.daySummary.backgroundColor } : {}),
                          ...(programmeThemeData.daySummary.padding ? { padding: programmeThemeData.daySummary.padding } : {}),
                          ...(programmeThemeData.daySummary.margin ? { margin: programmeThemeData.daySummary.margin } : {}),
                          ...(programmeThemeData.daySummary.gap ? { gap: programmeThemeData.daySummary.gap } : {}),
                        } : undefined}
                      >
                        <span
                          style={programmeThemeData?.dayNumber && Object.values(programmeThemeData.dayNumber).some(v => v) ? {
                            ...(programmeThemeData.dayNumber.color ? { color: programmeThemeData.dayNumber.color } : {}),
                            ...(programmeThemeData.dayNumber.fontSize ? { fontSize: programmeThemeData.dayNumber.fontSize } : {}),
                            ...(programmeThemeData.dayNumber.fontWeight ? { fontWeight: programmeThemeData.dayNumber.fontWeight } : {}),
                            ...(programmeThemeData.dayNumber.fontFamily ? { fontFamily: programmeThemeData.dayNumber.fontFamily } : {}),
                          } : undefined}
                        >
                          {num}
                        </span>
                        <h3
                          style={programmeThemeData?.dayTitle && Object.values(programmeThemeData.dayTitle).some(v => v) ? {
                            ...(programmeThemeData.dayTitle.color ? { color: programmeThemeData.dayTitle.color } : {}),
                            ...(programmeThemeData.dayTitle.backgroundColor ? { backgroundColor: programmeThemeData.dayTitle.backgroundColor } : {}),
                            ...(programmeThemeData.dayTitle.fontSize ? { fontSize: programmeThemeData.dayTitle.fontSize } : {}),
                            ...(programmeThemeData.dayTitle.fontWeight ? { fontWeight: programmeThemeData.dayTitle.fontWeight } : {}),
                            ...(programmeThemeData.dayTitle.fontFamily ? { fontFamily: programmeThemeData.dayTitle.fontFamily } : {}),
                            ...(programmeThemeData.dayTitle.lineHeight ? { lineHeight: programmeThemeData.dayTitle.lineHeight } : {}),
                            ...(programmeThemeData.dayTitle.letterSpacing ? { letterSpacing: programmeThemeData.dayTitle.letterSpacing } : {}),
                            ...(programmeThemeData.dayTitle.margin ? { margin: programmeThemeData.dayTitle.margin } : {}),
                            ...(programmeThemeData.dayTitle.padding ? { padding: programmeThemeData.dayTitle.padding } : {}),
                          } : undefined}
                        >
                          {item.title}
                        </h3>
                        <b
                          style={programmeThemeData?.dayToggle && Object.values(programmeThemeData.dayToggle).some(v => v) ? {
                            ...(programmeThemeData.dayToggle.color ? { color: programmeThemeData.dayToggle.color } : {}),
                            ...(programmeThemeData.dayToggle.fontSize ? { fontSize: programmeThemeData.dayToggle.fontSize } : {}),
                          } : undefined}
                        >
                          {"+"}
                        </b>
                      </summary>
                      <div className={"day-copy"}>
                        <p
                          style={programmeThemeData?.dayDesc && Object.values(programmeThemeData.dayDesc).some(v => v) ? {
                            ...(programmeThemeData.dayDesc.color ? { color: programmeThemeData.dayDesc.color } : {}),
                            ...(programmeThemeData.dayDesc.backgroundColor ? { backgroundColor: programmeThemeData.dayDesc.backgroundColor } : {}),
                            ...(programmeThemeData.dayDesc.fontSize ? { fontSize: programmeThemeData.dayDesc.fontSize } : {}),
                            ...(programmeThemeData.dayDesc.fontWeight ? { fontWeight: programmeThemeData.dayDesc.fontWeight } : {}),
                            ...(programmeThemeData.dayDesc.fontFamily ? { fontFamily: programmeThemeData.dayDesc.fontFamily } : {}),
                            ...(programmeThemeData.dayDesc.lineHeight ? { lineHeight: programmeThemeData.dayDesc.lineHeight } : {}),
                            ...(programmeThemeData.dayDesc.letterSpacing ? { letterSpacing: programmeThemeData.dayDesc.letterSpacing } : {}),
                            ...(programmeThemeData.dayDesc.margin ? { margin: programmeThemeData.dayDesc.margin } : {}),
                            ...(programmeThemeData.dayDesc.padding ? { padding: programmeThemeData.dayDesc.padding } : {}),
                          } : undefined}
                        >
                          {item.desc}
                        </p>
                        {item.night && (
                          <small
                            style={programmeThemeData?.dayNight && Object.values(programmeThemeData.dayNight).some(v => v) ? {
                              ...(programmeThemeData.dayNight.color ? { color: programmeThemeData.dayNight.color } : {}),
                              ...(programmeThemeData.dayNight.backgroundColor ? { backgroundColor: programmeThemeData.dayNight.backgroundColor } : {}),
                              ...(programmeThemeData.dayNight.fontSize ? { fontSize: programmeThemeData.dayNight.fontSize } : {}),
                              ...(programmeThemeData.dayNight.fontWeight ? { fontWeight: programmeThemeData.dayNight.fontWeight } : {}),
                              ...(programmeThemeData.dayNight.fontFamily ? { fontFamily: programmeThemeData.dayNight.fontFamily } : {}),
                              ...(programmeThemeData.dayNight.letterSpacing ? { letterSpacing: programmeThemeData.dayNight.letterSpacing } : {}),
                              ...(programmeThemeData.dayNight.margin ? { margin: programmeThemeData.dayNight.margin } : {}),
                              ...(programmeThemeData.dayNight.padding ? { padding: programmeThemeData.dayNight.padding } : {}),
                            } : undefined}
                          >
                            {item.night}
                          </small>
                        )}
                      </div>
                    </details>
                  );
                })}
              </div>
            </section>
          );
        })()}
        <section
          className={"page-text section"}
          style={organisationThemeData?.section && Object.values(organisationThemeData.section).some(v => v) ? {
            ...(organisationThemeData.section.backgroundColor ? { backgroundColor: organisationThemeData.section.backgroundColor } : {}),
            ...(organisationThemeData.section.padding ? { padding: organisationThemeData.section.padding } : {}),
            ...(organisationThemeData.section.margin ? { margin: organisationThemeData.section.margin } : {}),
            ...(organisationThemeData.section.border ? { border: organisationThemeData.section.border } : {}),
            ...(organisationThemeData.section.borderRadius ? { borderRadius: organisationThemeData.section.borderRadius } : {}),
            ...(organisationThemeData.section.gap ? { gap: organisationThemeData.section.gap } : {}),
            ...(organisationThemeData.section.width ? { width: organisationThemeData.section.width } : {}),
          } : undefined}
        >
          <h2
            style={organisationThemeData?.title && Object.values(organisationThemeData.title).some(v => v) ? {
              ...(organisationThemeData.title.color ? { color: organisationThemeData.title.color } : {}),
              ...(organisationThemeData.title.backgroundColor ? { backgroundColor: organisationThemeData.title.backgroundColor } : {}),
              ...(organisationThemeData.title.fontSize ? { fontSize: organisationThemeData.title.fontSize } : {}),
              ...(organisationThemeData.title.fontWeight ? { fontWeight: organisationThemeData.title.fontWeight } : {}),
              ...(organisationThemeData.title.fontFamily ? { fontFamily: organisationThemeData.title.fontFamily } : {}),
              ...(organisationThemeData.title.textAlign ? { textAlign: organisationThemeData.title.textAlign as any } : {}),
              ...(organisationThemeData.title.letterSpacing ? { letterSpacing: organisationThemeData.title.letterSpacing } : {}),
              ...(organisationThemeData.title.lineHeight ? { lineHeight: organisationThemeData.title.lineHeight } : {}),
              ...(organisationThemeData.title.margin ? { margin: organisationThemeData.title.margin } : {}),
              ...(organisationThemeData.title.padding ? { padding: organisationThemeData.title.padding } : {}),
            } : undefined}
          >
            {organisationData?.title || "Ce que nous choisissons ensemble."}
          </h2>
          <div
            style={organisationThemeData?.contentCol && Object.values(organisationThemeData.contentCol).some(v => v) ? {
              ...(organisationThemeData.contentCol.backgroundColor ? { backgroundColor: organisationThemeData.contentCol.backgroundColor } : {}),
              ...(organisationThemeData.contentCol.margin ? { margin: organisationThemeData.contentCol.margin } : {}),
              ...(organisationThemeData.contentCol.padding ? { padding: organisationThemeData.contentCol.padding } : {}),
            } : undefined}
          >
            <p
              style={organisationThemeData?.desc1 && Object.values(organisationThemeData.desc1).some(v => v) ? {
                ...(organisationThemeData.desc1.color ? { color: organisationThemeData.desc1.color } : {}),
                ...(organisationThemeData.desc1.backgroundColor ? { backgroundColor: organisationThemeData.desc1.backgroundColor } : {}),
                ...(organisationThemeData.desc1.fontSize ? { fontSize: organisationThemeData.desc1.fontSize } : {}),
                ...(organisationThemeData.desc1.fontWeight ? { fontWeight: organisationThemeData.desc1.fontWeight } : {}),
                ...(organisationThemeData.desc1.fontFamily ? { fontFamily: organisationThemeData.desc1.fontFamily } : {}),
                ...(organisationThemeData.desc1.letterSpacing ? { letterSpacing: organisationThemeData.desc1.letterSpacing } : {}),
                ...(organisationThemeData.desc1.lineHeight ? { lineHeight: organisationThemeData.desc1.lineHeight } : {}),
                ...(organisationThemeData.desc1.margin ? { margin: organisationThemeData.desc1.margin } : {}),
                ...(organisationThemeData.desc1.padding ? { padding: organisationThemeData.desc1.padding } : {}),
              } : undefined}
            >
              {organisationData?.desc1 || "Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux."}
            </p>
            <p
              style={organisationThemeData?.desc2 && Object.values(organisationThemeData.desc2).some(v => v) ? {
                ...(organisationThemeData.desc2.color ? { color: organisationThemeData.desc2.color } : {}),
                ...(organisationThemeData.desc2.backgroundColor ? { backgroundColor: organisationThemeData.desc2.backgroundColor } : {}),
                ...(organisationThemeData.desc2.fontSize ? { fontSize: organisationThemeData.desc2.fontSize } : {}),
                ...(organisationThemeData.desc2.fontWeight ? { fontWeight: organisationThemeData.desc2.fontWeight } : {}),
                ...(organisationThemeData.desc2.fontFamily ? { fontFamily: organisationThemeData.desc2.fontFamily } : {}),
                ...(organisationThemeData.desc2.letterSpacing ? { letterSpacing: organisationThemeData.desc2.letterSpacing } : {}),
                ...(organisationThemeData.desc2.lineHeight ? { lineHeight: organisationThemeData.desc2.lineHeight } : {}),
                ...(organisationThemeData.desc2.margin ? { margin: organisationThemeData.desc2.margin } : {}),
                ...(organisationThemeData.desc2.padding ? { padding: organisationThemeData.desc2.padding } : {}),
              } : undefined}
            >
              {organisationData?.desc2 || "Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite."}
            </p>
          </div>
        </section>
        <section
          className={"journey-logistics"}
          id={"organisation"}
          style={logisticsThemeData?.section && Object.values(logisticsThemeData.section).some(v => v) ? {
            ...(logisticsThemeData.section.backgroundColor ? { backgroundColor: logisticsThemeData.section.backgroundColor } : {}),
            ...(logisticsThemeData.section.padding ? { padding: logisticsThemeData.section.padding } : {}),
            ...(logisticsThemeData.section.margin ? { margin: logisticsThemeData.section.margin } : {}),
            ...(logisticsThemeData.section.border ? { border: logisticsThemeData.section.border } : {}),
            ...(logisticsThemeData.section.borderRadius ? { borderRadius: logisticsThemeData.section.borderRadius } : {}),
            ...(logisticsThemeData.section.gap ? { gap: logisticsThemeData.section.gap } : {}),
            ...(logisticsThemeData.section.width ? { width: logisticsThemeData.section.width } : {}),
          } : undefined}
        >
          <article
            style={logisticsThemeData?.card && Object.values(logisticsThemeData.card).some(v => v) ? {
              ...(logisticsThemeData.card.backgroundColor ? { backgroundColor: logisticsThemeData.card.backgroundColor } : {}),
              ...(logisticsThemeData.card.padding ? { padding: logisticsThemeData.card.padding } : {}),
              ...(logisticsThemeData.card.margin ? { margin: logisticsThemeData.card.margin } : {}),
              ...(logisticsThemeData.card.border ? { border: logisticsThemeData.card.border } : {}),
              ...(logisticsThemeData.card.borderRadius ? { borderRadius: logisticsThemeData.card.borderRadius } : {}),
            } : undefined}
          >
            <p
              className={"eyebrow"}
              style={logisticsThemeData?.eyebrow && Object.values(logisticsThemeData.eyebrow).some(v => v) ? {
                ...(logisticsThemeData.eyebrow.color ? { color: logisticsThemeData.eyebrow.color } : {}),
                ...(logisticsThemeData.eyebrow.backgroundColor ? { backgroundColor: logisticsThemeData.eyebrow.backgroundColor } : {}),
                ...(logisticsThemeData.eyebrow.fontSize ? { fontSize: logisticsThemeData.eyebrow.fontSize } : {}),
                ...(logisticsThemeData.eyebrow.fontWeight ? { fontWeight: logisticsThemeData.eyebrow.fontWeight } : {}),
                ...(logisticsThemeData.eyebrow.fontFamily ? { fontFamily: logisticsThemeData.eyebrow.fontFamily } : {}),
                ...(logisticsThemeData.eyebrow.textAlign ? { textAlign: logisticsThemeData.eyebrow.textAlign as any } : {}),
                ...(logisticsThemeData.eyebrow.textTransform ? { textTransform: logisticsThemeData.eyebrow.textTransform as any } : {}),
                ...(logisticsThemeData.eyebrow.letterSpacing ? { letterSpacing: logisticsThemeData.eyebrow.letterSpacing } : {}),
                ...(logisticsThemeData.eyebrow.lineHeight ? { lineHeight: logisticsThemeData.eyebrow.lineHeight } : {}),
                ...(logisticsThemeData.eyebrow.margin ? { margin: logisticsThemeData.eyebrow.margin } : {}),
                ...(logisticsThemeData.eyebrow.padding ? { padding: logisticsThemeData.eyebrow.padding } : {}),
              } : undefined}
            >
              {logisticsData?.card1Eyebrow || logisticsData?.block1_eyebrow || "HÉBERGEMENTS"}
            </p>
            <h3
              style={logisticsThemeData?.title && Object.values(logisticsThemeData.title).some(v => v) ? {
                ...(logisticsThemeData.title.color ? { color: logisticsThemeData.title.color } : {}),
                ...(logisticsThemeData.title.backgroundColor ? { backgroundColor: logisticsThemeData.title.backgroundColor } : {}),
                ...(logisticsThemeData.title.fontSize ? { fontSize: logisticsThemeData.title.fontSize } : {}),
                ...(logisticsThemeData.title.fontWeight ? { fontWeight: logisticsThemeData.title.fontWeight } : {}),
                ...(logisticsThemeData.title.fontFamily ? { fontFamily: logisticsThemeData.title.fontFamily } : {}),
                ...(logisticsThemeData.title.textAlign ? { textAlign: logisticsThemeData.title.textAlign as any } : {}),
                ...(logisticsThemeData.title.letterSpacing ? { letterSpacing: logisticsThemeData.title.letterSpacing } : {}),
                ...(logisticsThemeData.title.lineHeight ? { lineHeight: logisticsThemeData.title.lineHeight } : {}),
                ...(logisticsThemeData.title.margin ? { margin: logisticsThemeData.title.margin } : {}),
                ...(logisticsThemeData.title.padding ? { padding: logisticsThemeData.title.padding } : {}),
              } : undefined}
            >
              {logisticsData?.card1Title || logisticsData?.block1_title || "Des adresses à votre image."}
            </h3>
            <p
              style={logisticsThemeData?.desc && Object.values(logisticsThemeData.desc).some(v => v) ? {
                ...(logisticsThemeData.desc.color ? { color: logisticsThemeData.desc.color } : {}),
                ...(logisticsThemeData.desc.backgroundColor ? { backgroundColor: logisticsThemeData.desc.backgroundColor } : {}),
                ...(logisticsThemeData.desc.fontSize ? { fontSize: logisticsThemeData.desc.fontSize } : {}),
                ...(logisticsThemeData.desc.fontWeight ? { fontWeight: logisticsThemeData.desc.fontWeight } : {}),
                ...(logisticsThemeData.desc.fontFamily ? { fontFamily: logisticsThemeData.desc.fontFamily } : {}),
                ...(logisticsThemeData.desc.letterSpacing ? { letterSpacing: logisticsThemeData.desc.letterSpacing } : {}),
                ...(logisticsThemeData.desc.lineHeight ? { lineHeight: logisticsThemeData.desc.lineHeight } : {}),
                ...(logisticsThemeData.desc.margin ? { margin: logisticsThemeData.desc.margin } : {}),
                ...(logisticsThemeData.desc.padding ? { padding: logisticsThemeData.desc.padding } : {}),
              } : undefined}
            >
              {logisticsData?.card1Desc || logisticsData?.block1_desc || "Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation."}
            </p>
          </article>
          <article
            style={logisticsThemeData?.card && Object.values(logisticsThemeData.card).some(v => v) ? {
              ...(logisticsThemeData.card.backgroundColor ? { backgroundColor: logisticsThemeData.card.backgroundColor } : {}),
              ...(logisticsThemeData.card.padding ? { padding: logisticsThemeData.card.padding } : {}),
              ...(logisticsThemeData.card.margin ? { margin: logisticsThemeData.card.margin } : {}),
              ...(logisticsThemeData.card.border ? { border: logisticsThemeData.card.border } : {}),
              ...(logisticsThemeData.card.borderRadius ? { borderRadius: logisticsThemeData.card.borderRadius } : {}),
            } : undefined}
          >
            <p
              className={"eyebrow"}
              style={logisticsThemeData?.eyebrow && Object.values(logisticsThemeData.eyebrow).some(v => v) ? {
                ...(logisticsThemeData.eyebrow.color ? { color: logisticsThemeData.eyebrow.color } : {}),
                ...(logisticsThemeData.eyebrow.backgroundColor ? { backgroundColor: logisticsThemeData.eyebrow.backgroundColor } : {}),
                ...(logisticsThemeData.eyebrow.fontSize ? { fontSize: logisticsThemeData.eyebrow.fontSize } : {}),
                ...(logisticsThemeData.eyebrow.fontWeight ? { fontWeight: logisticsThemeData.eyebrow.fontWeight } : {}),
                ...(logisticsThemeData.eyebrow.fontFamily ? { fontFamily: logisticsThemeData.eyebrow.fontFamily } : {}),
                ...(logisticsThemeData.eyebrow.textAlign ? { textAlign: logisticsThemeData.eyebrow.textAlign as any } : {}),
                ...(logisticsThemeData.eyebrow.textTransform ? { textTransform: logisticsThemeData.eyebrow.textTransform as any } : {}),
                ...(logisticsThemeData.eyebrow.letterSpacing ? { letterSpacing: logisticsThemeData.eyebrow.letterSpacing } : {}),
                ...(logisticsThemeData.eyebrow.lineHeight ? { lineHeight: logisticsThemeData.eyebrow.lineHeight } : {}),
                ...(logisticsThemeData.eyebrow.margin ? { margin: logisticsThemeData.eyebrow.margin } : {}),
                ...(logisticsThemeData.eyebrow.padding ? { padding: logisticsThemeData.eyebrow.padding } : {}),
              } : undefined}
            >
              {logisticsData?.card2Eyebrow || logisticsData?.block2_eyebrow || "ACCOMPAGNEMENT"}
            </p>
            <h3
              style={logisticsThemeData?.title && Object.values(logisticsThemeData.title).some(v => v) ? {
                ...(logisticsThemeData.title.color ? { color: logisticsThemeData.title.color } : {}),
                ...(logisticsThemeData.title.backgroundColor ? { backgroundColor: logisticsThemeData.title.backgroundColor } : {}),
                ...(logisticsThemeData.title.fontSize ? { fontSize: logisticsThemeData.title.fontSize } : {}),
                ...(logisticsThemeData.title.fontWeight ? { fontWeight: logisticsThemeData.title.fontWeight } : {}),
                ...(logisticsThemeData.title.fontFamily ? { fontFamily: logisticsThemeData.title.fontFamily } : {}),
                ...(logisticsThemeData.title.textAlign ? { textAlign: logisticsThemeData.title.textAlign as any } : {}),
                ...(logisticsThemeData.title.letterSpacing ? { letterSpacing: logisticsThemeData.title.letterSpacing } : {}),
                ...(logisticsThemeData.title.lineHeight ? { lineHeight: logisticsThemeData.title.lineHeight } : {}),
                ...(logisticsThemeData.title.margin ? { margin: logisticsThemeData.title.margin } : {}),
                ...(logisticsThemeData.title.padding ? { padding: logisticsThemeData.title.padding } : {}),
              } : undefined}
            >
              {logisticsData?.card2Title || logisticsData?.block2_title || "La bonne présence."}
            </h3>
            <p
              style={logisticsThemeData?.desc && Object.values(logisticsThemeData.desc).some(v => v) ? {
                ...(logisticsThemeData.desc.color ? { color: logisticsThemeData.desc.color } : {}),
                ...(logisticsThemeData.desc.backgroundColor ? { backgroundColor: logisticsThemeData.desc.backgroundColor } : {}),
                ...(logisticsThemeData.desc.fontSize ? { fontSize: logisticsThemeData.desc.fontSize } : {}),
                ...(logisticsThemeData.desc.fontWeight ? { fontWeight: logisticsThemeData.desc.fontWeight } : {}),
                ...(logisticsThemeData.desc.fontFamily ? { fontFamily: logisticsThemeData.desc.fontFamily } : {}),
                ...(logisticsThemeData.desc.letterSpacing ? { letterSpacing: logisticsThemeData.desc.letterSpacing } : {}),
                ...(logisticsThemeData.desc.lineHeight ? { lineHeight: logisticsThemeData.desc.lineHeight } : {}),
                ...(logisticsThemeData.desc.margin ? { margin: logisticsThemeData.desc.margin } : {}),
                ...(logisticsThemeData.desc.padding ? { padding: logisticsThemeData.desc.padding } : {}),
              } : undefined}
            >
              {logisticsData?.card2Desc || logisticsData?.block2_desc || "Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis."}
            </p>
          </article>
          <article
            style={logisticsThemeData?.card && Object.values(logisticsThemeData.card).some(v => v) ? {
              ...(logisticsThemeData.card.backgroundColor ? { backgroundColor: logisticsThemeData.card.backgroundColor } : {}),
              ...(logisticsThemeData.card.padding ? { padding: logisticsThemeData.card.padding } : {}),
              ...(logisticsThemeData.card.margin ? { margin: logisticsThemeData.card.margin } : {}),
              ...(logisticsThemeData.card.border ? { border: logisticsThemeData.card.border } : {}),
              ...(logisticsThemeData.card.borderRadius ? { borderRadius: logisticsThemeData.card.borderRadius } : {}),
            } : undefined}
          >
            <p
              className={"eyebrow"}
              style={logisticsThemeData?.eyebrow && Object.values(logisticsThemeData.eyebrow).some(v => v) ? {
                ...(logisticsThemeData.eyebrow.color ? { color: logisticsThemeData.eyebrow.color } : {}),
                ...(logisticsThemeData.eyebrow.backgroundColor ? { backgroundColor: logisticsThemeData.eyebrow.backgroundColor } : {}),
                ...(logisticsThemeData.eyebrow.fontSize ? { fontSize: logisticsThemeData.eyebrow.fontSize } : {}),
                ...(logisticsThemeData.eyebrow.fontWeight ? { fontWeight: logisticsThemeData.eyebrow.fontWeight } : {}),
                ...(logisticsThemeData.eyebrow.fontFamily ? { fontFamily: logisticsThemeData.eyebrow.fontFamily } : {}),
                ...(logisticsThemeData.eyebrow.textAlign ? { textAlign: logisticsThemeData.eyebrow.textAlign as any } : {}),
                ...(logisticsThemeData.eyebrow.textTransform ? { textTransform: logisticsThemeData.eyebrow.textTransform as any } : {}),
                ...(logisticsThemeData.eyebrow.letterSpacing ? { letterSpacing: logisticsThemeData.eyebrow.letterSpacing } : {}),
                ...(logisticsThemeData.eyebrow.lineHeight ? { lineHeight: logisticsThemeData.eyebrow.lineHeight } : {}),
                ...(logisticsThemeData.eyebrow.margin ? { margin: logisticsThemeData.eyebrow.margin } : {}),
                ...(logisticsThemeData.eyebrow.padding ? { padding: logisticsThemeData.eyebrow.padding } : {}),
              } : undefined}
            >
              {logisticsData?.card3Eyebrow || logisticsData?.block3_eyebrow || "BUDGET & PRESTATIONS"}
            </p>
            <h3
              style={logisticsThemeData?.title && Object.values(logisticsThemeData.title).some(v => v) ? {
                ...(logisticsThemeData.title.color ? { color: logisticsThemeData.title.color } : {}),
                ...(logisticsThemeData.title.backgroundColor ? { backgroundColor: logisticsThemeData.title.backgroundColor } : {}),
                ...(logisticsThemeData.title.fontSize ? { fontSize: logisticsThemeData.title.fontSize } : {}),
                ...(logisticsThemeData.title.fontWeight ? { fontWeight: logisticsThemeData.title.fontWeight } : {}),
                ...(logisticsThemeData.title.fontFamily ? { fontFamily: logisticsThemeData.title.fontFamily } : {}),
                ...(logisticsThemeData.title.textAlign ? { textAlign: logisticsThemeData.title.textAlign as any } : {}),
                ...(logisticsThemeData.title.letterSpacing ? { letterSpacing: logisticsThemeData.title.letterSpacing } : {}),
                ...(logisticsThemeData.title.lineHeight ? { lineHeight: logisticsThemeData.title.lineHeight } : {}),
                ...(logisticsThemeData.title.margin ? { margin: logisticsThemeData.title.margin } : {}),
                ...(logisticsThemeData.title.padding ? { padding: logisticsThemeData.title.padding } : {}),
              } : undefined}
            >
              {logisticsData?.card3Title || logisticsData?.block3_title || "Une proposition détaillée."}
            </h3>
            <p
              style={logisticsThemeData?.desc && Object.values(logisticsThemeData.desc).some(v => v) ? {
                ...(logisticsThemeData.desc.color ? { color: logisticsThemeData.desc.color } : {}),
                ...(logisticsThemeData.desc.backgroundColor ? { backgroundColor: logisticsThemeData.desc.backgroundColor } : {}),
                ...(logisticsThemeData.desc.fontSize ? { fontSize: logisticsThemeData.desc.fontSize } : {}),
                ...(logisticsThemeData.desc.fontWeight ? { fontWeight: logisticsThemeData.desc.fontWeight } : {}),
                ...(logisticsThemeData.desc.fontFamily ? { fontFamily: logisticsThemeData.desc.fontFamily } : {}),
                ...(logisticsThemeData.desc.letterSpacing ? { letterSpacing: logisticsThemeData.desc.letterSpacing } : {}),
                ...(logisticsThemeData.desc.lineHeight ? { lineHeight: logisticsThemeData.desc.lineHeight } : {}),
                ...(logisticsThemeData.desc.margin ? { margin: logisticsThemeData.desc.margin } : {}),
                ...(logisticsThemeData.desc.padding ? { padding: logisticsThemeData.desc.padding } : {}),
              } : undefined}
            >
              {logisticsData?.card3Desc || logisticsData?.block3_desc || "Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation."}
            </p>
          </article>
        </section>
        {(() => {
          const faq = {
            eyebrow: faqData?.eyebrow || DEFAULT_FAQ.eyebrow,
            title: faqData?.title || DEFAULT_FAQ.title,
            bottomLinkText: faqData?.bottomLinkText || faqData?.linkText || "Toutes les questions fréquentes →",
            bottomLinkUrl: faqData?.bottomLinkUrl || faqData?.linkUrl || "/faq",
            items: (faqData?.items && faqData.items.length > 0)
              ? faqData.items.map((it: any) => ({
                  question: it.question || it.q || '',
                  answer: it.answer || it.a || ''
                }))
              : [
                  {
                    question: "Peut-on modifier les étapes et la durée ?",
                    answer: "Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours."
                  },
                  {
                    question: "Comment choisir nos hébergements ?",
                    answer: "Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation."
                  },
                  {
                    question: "Comment connaître le prix et les prestations ?",
                    answer: "Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément."
                  }
                ]
          };

          return (
            <section
              className={"journey-questions section"}
              style={faqThemeData?.section && Object.values(faqThemeData.section).some(v => v) ? {
                ...(faqThemeData.section.backgroundColor ? { backgroundColor: faqThemeData.section.backgroundColor } : {}),
                ...(faqThemeData.section.padding ? { padding: faqThemeData.section.padding } : {}),
                ...(faqThemeData.section.margin ? { margin: faqThemeData.section.margin } : {}),
                ...(faqThemeData.section.border ? { border: faqThemeData.section.border } : {}),
                ...(faqThemeData.section.borderRadius ? { borderRadius: faqThemeData.section.borderRadius } : {}),
                ...(faqThemeData.section.width ? { width: faqThemeData.section.width } : {}),
              } : undefined}
            >
              <p
                className={"eyebrow"}
                style={faqThemeData?.eyebrow && Object.values(faqThemeData.eyebrow).some(v => v) ? {
                  ...(faqThemeData.eyebrow.color ? { color: faqThemeData.eyebrow.color } : {}),
                  ...(faqThemeData.eyebrow.backgroundColor ? { backgroundColor: faqThemeData.eyebrow.backgroundColor } : {}),
                  ...(faqThemeData.eyebrow.fontSize ? { fontSize: faqThemeData.eyebrow.fontSize } : {}),
                  ...(faqThemeData.eyebrow.fontWeight ? { fontWeight: faqThemeData.eyebrow.fontWeight } : {}),
                  ...(faqThemeData.eyebrow.fontFamily ? { fontFamily: faqThemeData.eyebrow.fontFamily } : {}),
                  ...(faqThemeData.eyebrow.textAlign ? { textAlign: faqThemeData.eyebrow.textAlign as any } : {}),
                  ...(faqThemeData.eyebrow.textTransform ? { textTransform: faqThemeData.eyebrow.textTransform as any } : {}),
                  ...(faqThemeData.eyebrow.letterSpacing ? { letterSpacing: faqThemeData.eyebrow.letterSpacing } : {}),
                  ...(faqThemeData.eyebrow.lineHeight ? { lineHeight: faqThemeData.eyebrow.lineHeight } : {}),
                  ...(faqThemeData.eyebrow.margin ? { margin: faqThemeData.eyebrow.margin } : {}),
                  ...(faqThemeData.eyebrow.padding ? { padding: faqThemeData.eyebrow.padding } : {}),
                } : undefined}
              >
                {faq.eyebrow}
              </p>
              <h2
                style={faqThemeData?.title && Object.values(faqThemeData.title).some(v => v) ? {
                  ...(faqThemeData.title.color ? { color: faqThemeData.title.color } : {}),
                  ...(faqThemeData.title.backgroundColor ? { backgroundColor: faqThemeData.title.backgroundColor } : {}),
                  ...(faqThemeData.title.fontSize ? { fontSize: faqThemeData.title.fontSize } : {}),
                  ...(faqThemeData.title.fontWeight ? { fontWeight: faqThemeData.title.fontWeight } : {}),
                  ...(faqThemeData.title.fontFamily ? { fontFamily: faqThemeData.title.fontFamily } : {}),
                  ...(faqThemeData.title.textAlign ? { textAlign: faqThemeData.title.textAlign as any } : {}),
                  ...(faqThemeData.title.letterSpacing ? { letterSpacing: faqThemeData.title.letterSpacing } : {}),
                  ...(faqThemeData.title.lineHeight ? { lineHeight: faqThemeData.title.lineHeight } : {}),
                  ...(faqThemeData.title.margin ? { margin: faqThemeData.title.margin } : {}),
                  ...(faqThemeData.title.padding ? { padding: faqThemeData.title.padding } : {}),
                } : undefined}
              >
                {faq.title}
              </h2>
              {faq.items.map((item: any, idx: number) => (
                <details
                  key={idx}
                  style={faqThemeData?.item && Object.values(faqThemeData.item).some(v => v) ? {
                    ...(faqThemeData.item.backgroundColor ? { backgroundColor: faqThemeData.item.backgroundColor } : {}),
                    ...(faqThemeData.item.margin ? { margin: faqThemeData.item.margin } : {}),
                    ...(faqThemeData.item.padding ? { padding: faqThemeData.item.padding } : {}),
                    ...(faqThemeData.item.border ? { border: faqThemeData.item.border } : {}),
                    ...(faqThemeData.item.borderRadius ? { borderRadius: faqThemeData.item.borderRadius } : {}),
                  } : undefined}
                >
                  <summary
                    style={faqThemeData?.question && Object.values(faqThemeData.question).some(v => v) ? {
                      ...(faqThemeData.question.color ? { color: faqThemeData.question.color } : {}),
                      ...(faqThemeData.question.backgroundColor ? { backgroundColor: faqThemeData.question.backgroundColor } : {}),
                      ...(faqThemeData.question.fontSize ? { fontSize: faqThemeData.question.fontSize } : {}),
                      ...(faqThemeData.question.fontWeight ? { fontWeight: faqThemeData.question.fontWeight } : {}),
                      ...(faqThemeData.question.fontFamily ? { fontFamily: faqThemeData.question.fontFamily } : {}),
                      ...(faqThemeData.question.lineHeight ? { lineHeight: faqThemeData.question.lineHeight } : {}),
                      ...(faqThemeData.question.letterSpacing ? { letterSpacing: faqThemeData.question.letterSpacing } : {}),
                      ...(faqThemeData.question.margin ? { margin: faqThemeData.question.margin } : {}),
                      ...(faqThemeData.question.padding ? { padding: faqThemeData.question.padding } : {}),
                    } : undefined}
                  >
                    {item.question}
                  </summary>
                  <p
                    style={faqThemeData?.answer && Object.values(faqThemeData.answer).some(v => v) ? {
                      ...(faqThemeData.answer.color ? { color: faqThemeData.answer.color } : {}),
                      ...(faqThemeData.answer.backgroundColor ? { backgroundColor: faqThemeData.answer.backgroundColor } : {}),
                      ...(faqThemeData.answer.fontSize ? { fontSize: faqThemeData.answer.fontSize } : {}),
                      ...(faqThemeData.answer.fontWeight ? { fontWeight: faqThemeData.answer.fontWeight } : {}),
                      ...(faqThemeData.answer.fontFamily ? { fontFamily: faqThemeData.answer.fontFamily } : {}),
                      ...(faqThemeData.answer.letterSpacing ? { letterSpacing: faqThemeData.answer.letterSpacing } : {}),
                      ...(faqThemeData.answer.lineHeight ? { lineHeight: faqThemeData.answer.lineHeight } : {}),
                      ...(faqThemeData.answer.margin ? { margin: faqThemeData.answer.margin } : {}),
                      ...(faqThemeData.answer.padding ? { padding: faqThemeData.answer.padding } : {}),
                    } : undefined}
                  >
                    {item.answer}
                  </p>
                </details>
              ))}
              <p
                style={faqThemeData?.linkWrap && Object.values(faqThemeData.linkWrap).some(v => v) ? {
                  ...(faqThemeData.linkWrap.backgroundColor ? { backgroundColor: faqThemeData.linkWrap.backgroundColor } : {}),
                  ...(faqThemeData.linkWrap.margin ? { margin: faqThemeData.linkWrap.margin } : {}),
                  ...(faqThemeData.linkWrap.padding ? { padding: faqThemeData.linkWrap.padding } : {}),
                  ...(faqThemeData.linkWrap.textAlign ? { textAlign: faqThemeData.linkWrap.textAlign as any } : {}),
                } : undefined}
              >
                <a
                  className={"text-link"}
                  href={faq.bottomLinkUrl}
                  style={faqThemeData?.bottomLink && Object.values(faqThemeData.bottomLink).some(v => v) ? {
                    ...(faqThemeData.bottomLink.color ? { color: faqThemeData.bottomLink.color } : {}),
                    ...(faqThemeData.bottomLink.backgroundColor ? { backgroundColor: faqThemeData.bottomLink.backgroundColor } : {}),
                    ...(faqThemeData.bottomLink.fontSize ? { fontSize: faqThemeData.bottomLink.fontSize } : {}),
                    ...(faqThemeData.bottomLink.fontWeight ? { fontWeight: faqThemeData.bottomLink.fontWeight } : {}),
                    ...(faqThemeData.bottomLink.fontFamily ? { fontFamily: faqThemeData.bottomLink.fontFamily } : {}),
                    ...(faqThemeData.bottomLink.letterSpacing ? { letterSpacing: faqThemeData.bottomLink.letterSpacing } : {}),
                    ...(faqThemeData.bottomLink.lineHeight ? { lineHeight: faqThemeData.bottomLink.lineHeight } : {}),
                    ...(faqThemeData.bottomLink.margin ? { margin: faqThemeData.bottomLink.margin } : {}),
                    ...(faqThemeData.bottomLink.padding ? { padding: faqThemeData.bottomLink.padding } : {}),
                  } : undefined}
                >
                  {faq.bottomLinkText}
                </a>
              </p>
            </section>
          );
        })()}
        {(() => {
          const rel = {
            eyebrow: relatedJourneysData?.eyebrow || DEFAULT_RELATED_JOURNEYS.eyebrow,
            title: relatedJourneysData?.title || DEFAULT_RELATED_JOURNEYS.title,
            allLinkText: relatedJourneysData?.allLinkText || relatedJourneysData?.linkText || "Toute notre collection →",
            allLinkUrl: relatedJourneysData?.allLinkUrl || relatedJourneysData?.linkUrl || "/voyages",
            journeys: (relatedJourneysData?.journeys && relatedJourneysData.journeys.length > 0)
              ? relatedJourneysData.journeys
              : (relatedJourneysData?.items && relatedJourneysData.items.length > 0)
                ? relatedJourneysData.items
                : [
                    {
                      image: "/varanasi-opt-960.webp",
                      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
                      title: "Aux sources du Gange",
                      desc: "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
                      linkText: "Découvrir le parcours →",
                      link: "/sources-gange"
                    },
                    {
                      image: "/varanasi-opt-960.webp",
                      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
                      title: "Sur les pas du Bouddha",
                      desc: "Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.",
                      linkText: "Découvrir le parcours →",
                      link: "/sur-les-pas-bouddha"
                    },
                    {
                      image: "/jaipur-opt-960.webp",
                      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
                      title: "De palais en villages.",
                      desc: "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
                      linkText: "Découvrir le parcours →",
                      link: "/rajasthan"
                    }
                  ]
          };

          return (
            <section
              className={"related-journeys section"}
              id={"autres-voyages"}
              style={relatedJourneysThemeData?.section && Object.values(relatedJourneysThemeData.section).some(v => v) ? {
                ...(relatedJourneysThemeData.section.backgroundColor ? { backgroundColor: relatedJourneysThemeData.section.backgroundColor } : {}),
                ...(relatedJourneysThemeData.section.padding ? { padding: relatedJourneysThemeData.section.padding } : {}),
                ...(relatedJourneysThemeData.section.margin ? { margin: relatedJourneysThemeData.section.margin } : {}),
                ...(relatedJourneysThemeData.section.border ? { border: relatedJourneysThemeData.section.border } : {}),
                ...(relatedJourneysThemeData.section.borderRadius ? { borderRadius: relatedJourneysThemeData.section.borderRadius } : {}),
                ...(relatedJourneysThemeData.section.width ? { width: relatedJourneysThemeData.section.width } : {}),
              } : undefined}
            >
              <div
                className={"section-heading"}
                style={relatedJourneysThemeData?.heading && Object.values(relatedJourneysThemeData.heading).some(v => v) ? {
                  ...(relatedJourneysThemeData.heading.backgroundColor ? { backgroundColor: relatedJourneysThemeData.heading.backgroundColor } : {}),
                  ...(relatedJourneysThemeData.heading.margin ? { margin: relatedJourneysThemeData.heading.margin } : {}),
                  ...(relatedJourneysThemeData.heading.padding ? { padding: relatedJourneysThemeData.heading.padding } : {}),
                  ...(relatedJourneysThemeData.heading.gap ? { gap: relatedJourneysThemeData.heading.gap } : {}),
                } : undefined}
              >
                <div>
                  <p
                    className={"eyebrow"}
                    style={relatedJourneysThemeData?.headerEyebrow && Object.values(relatedJourneysThemeData.headerEyebrow).some(v => v) ? {
                      ...(relatedJourneysThemeData.headerEyebrow.color ? { color: relatedJourneysThemeData.headerEyebrow.color } : {}),
                      ...(relatedJourneysThemeData.headerEyebrow.backgroundColor ? { backgroundColor: relatedJourneysThemeData.headerEyebrow.backgroundColor } : {}),
                      ...(relatedJourneysThemeData.headerEyebrow.fontSize ? { fontSize: relatedJourneysThemeData.headerEyebrow.fontSize } : {}),
                      ...(relatedJourneysThemeData.headerEyebrow.fontWeight ? { fontWeight: relatedJourneysThemeData.headerEyebrow.fontWeight } : {}),
                      ...(relatedJourneysThemeData.headerEyebrow.fontFamily ? { fontFamily: relatedJourneysThemeData.headerEyebrow.fontFamily } : {}),
                      ...(relatedJourneysThemeData.headerEyebrow.textAlign ? { textAlign: relatedJourneysThemeData.headerEyebrow.textAlign as any } : {}),
                      ...(relatedJourneysThemeData.headerEyebrow.textTransform ? { textTransform: relatedJourneysThemeData.headerEyebrow.textTransform as any } : {}),
                      ...(relatedJourneysThemeData.headerEyebrow.letterSpacing ? { letterSpacing: relatedJourneysThemeData.headerEyebrow.letterSpacing } : {}),
                      ...(relatedJourneysThemeData.headerEyebrow.lineHeight ? { lineHeight: relatedJourneysThemeData.headerEyebrow.lineHeight } : {}),
                      ...(relatedJourneysThemeData.headerEyebrow.margin ? { margin: relatedJourneysThemeData.headerEyebrow.margin } : {}),
                      ...(relatedJourneysThemeData.headerEyebrow.padding ? { padding: relatedJourneysThemeData.headerEyebrow.padding } : {}),
                    } : undefined}
                  >
                    {rel.eyebrow}
                  </p>
                  <h2
                    style={relatedJourneysThemeData?.headerTitle && Object.values(relatedJourneysThemeData.headerTitle).some(v => v) ? {
                      ...(relatedJourneysThemeData.headerTitle.color ? { color: relatedJourneysThemeData.headerTitle.color } : {}),
                      ...(relatedJourneysThemeData.headerTitle.backgroundColor ? { backgroundColor: relatedJourneysThemeData.headerTitle.backgroundColor } : {}),
                      ...(relatedJourneysThemeData.headerTitle.fontSize ? { fontSize: relatedJourneysThemeData.headerTitle.fontSize } : {}),
                      ...(relatedJourneysThemeData.headerTitle.fontWeight ? { fontWeight: relatedJourneysThemeData.headerTitle.fontWeight } : {}),
                      ...(relatedJourneysThemeData.headerTitle.fontFamily ? { fontFamily: relatedJourneysThemeData.headerTitle.fontFamily } : {}),
                      ...(relatedJourneysThemeData.headerTitle.textAlign ? { textAlign: relatedJourneysThemeData.headerTitle.textAlign as any } : {}),
                      ...(relatedJourneysThemeData.headerTitle.letterSpacing ? { letterSpacing: relatedJourneysThemeData.headerTitle.letterSpacing } : {}),
                      ...(relatedJourneysThemeData.headerTitle.lineHeight ? { lineHeight: relatedJourneysThemeData.headerTitle.lineHeight } : {}),
                      ...(relatedJourneysThemeData.headerTitle.margin ? { margin: relatedJourneysThemeData.headerTitle.margin } : {}),
                      ...(relatedJourneysThemeData.headerTitle.padding ? { padding: relatedJourneysThemeData.headerTitle.padding } : {}),
                    } : undefined}
                  >
                    {rel.title}
                  </h2>
                </div>
                <a
                  className={"text-link"}
                  href={rel.allLinkUrl}
                  style={relatedJourneysThemeData?.headerLink && Object.values(relatedJourneysThemeData.headerLink).some(v => v) ? {
                    ...(relatedJourneysThemeData.headerLink.color ? { color: relatedJourneysThemeData.headerLink.color } : {}),
                    ...(relatedJourneysThemeData.headerLink.backgroundColor ? { backgroundColor: relatedJourneysThemeData.headerLink.backgroundColor } : {}),
                    ...(relatedJourneysThemeData.headerLink.fontSize ? { fontSize: relatedJourneysThemeData.headerLink.fontSize } : {}),
                    ...(relatedJourneysThemeData.headerLink.fontWeight ? { fontWeight: relatedJourneysThemeData.headerLink.fontWeight } : {}),
                    ...(relatedJourneysThemeData.headerLink.fontFamily ? { fontFamily: relatedJourneysThemeData.headerLink.fontFamily } : {}),
                    ...(relatedJourneysThemeData.headerLink.letterSpacing ? { letterSpacing: relatedJourneysThemeData.headerLink.letterSpacing } : {}),
                    ...(relatedJourneysThemeData.headerLink.lineHeight ? { lineHeight: relatedJourneysThemeData.headerLink.lineHeight } : {}),
                    ...(relatedJourneysThemeData.headerLink.margin ? { margin: relatedJourneysThemeData.headerLink.margin } : {}),
                    ...(relatedJourneysThemeData.headerLink.padding ? { padding: relatedJourneysThemeData.headerLink.padding } : {}),
                  } : undefined}
                >
                  {rel.allLinkText}
                </a>
              </div>
              <div
                className={"related-grid"}
                style={relatedJourneysThemeData?.grid && Object.values(relatedJourneysThemeData.grid).some(v => v) ? {
                  ...(relatedJourneysThemeData.grid.gap ? { gap: relatedJourneysThemeData.grid.gap } : {}),
                  ...(relatedJourneysThemeData.grid.margin ? { margin: relatedJourneysThemeData.grid.margin } : {}),
                  ...(relatedJourneysThemeData.grid.padding ? { padding: relatedJourneysThemeData.grid.padding } : {}),
                } : undefined}
              >
                {rel.journeys.map((item: any, idx: number) => (
                  <a
                    key={idx}
                    className={"related-voyage"}
                    href={item.link || item.linkUrl || "#"}
                    style={relatedJourneysThemeData?.card && Object.values(relatedJourneysThemeData.card).some(v => v) ? {
                      ...(relatedJourneysThemeData.card.backgroundColor ? { backgroundColor: relatedJourneysThemeData.card.backgroundColor } : {}),
                      ...(relatedJourneysThemeData.card.padding ? { padding: relatedJourneysThemeData.card.padding } : {}),
                      ...(relatedJourneysThemeData.card.margin ? { margin: relatedJourneysThemeData.card.margin } : {}),
                      ...(relatedJourneysThemeData.card.border ? { border: relatedJourneysThemeData.card.border } : {}),
                      ...(relatedJourneysThemeData.card.borderRadius ? { borderRadius: relatedJourneysThemeData.card.borderRadius } : {}),
                    } : undefined}
                  >
                    <img
                      src={item.image || "/varanasi-opt-960.webp"}
                      alt={item.title || "Voyage"}
                      loading={"lazy"}
                      width={"960"}
                      height={"600"}
                      decoding={"async"}
                      style={relatedJourneysThemeData?.image && Object.values(relatedJourneysThemeData.image).some(v => v) ? {
                        ...(relatedJourneysThemeData.image.width ? { width: relatedJourneysThemeData.image.width } : {}),
                        ...(relatedJourneysThemeData.image.height ? { height: relatedJourneysThemeData.image.height } : {}),
                        ...(relatedJourneysThemeData.image.objectFit ? { objectFit: relatedJourneysThemeData.image.objectFit as any } : {}),
                        ...(relatedJourneysThemeData.image.borderRadius ? { borderRadius: relatedJourneysThemeData.image.borderRadius } : {}),
                        ...(relatedJourneysThemeData.image.margin ? { margin: relatedJourneysThemeData.image.margin } : {}),
                        ...(relatedJourneysThemeData.image.padding ? { padding: relatedJourneysThemeData.image.padding } : {}),
                      } : undefined}
                    />
                    <div
                      style={relatedJourneysThemeData?.cardContent && Object.values(relatedJourneysThemeData.cardContent).some(v => v) ? {
                        ...(relatedJourneysThemeData.cardContent.backgroundColor ? { backgroundColor: relatedJourneysThemeData.cardContent.backgroundColor } : {}),
                        ...(relatedJourneysThemeData.cardContent.margin ? { margin: relatedJourneysThemeData.cardContent.margin } : {}),
                        ...(relatedJourneysThemeData.cardContent.padding ? { padding: relatedJourneysThemeData.cardContent.padding } : {}),
                      } : undefined}
                    >
                      <p
                        className={"eyebrow"}
                        style={relatedJourneysThemeData?.cardEyebrow && Object.values(relatedJourneysThemeData.cardEyebrow).some(v => v) ? {
                          ...(relatedJourneysThemeData.cardEyebrow.color ? { color: relatedJourneysThemeData.cardEyebrow.color } : {}),
                          ...(relatedJourneysThemeData.cardEyebrow.backgroundColor ? { backgroundColor: relatedJourneysThemeData.cardEyebrow.backgroundColor } : {}),
                          ...(relatedJourneysThemeData.cardEyebrow.fontSize ? { fontSize: relatedJourneysThemeData.cardEyebrow.fontSize } : {}),
                          ...(relatedJourneysThemeData.cardEyebrow.fontWeight ? { fontWeight: relatedJourneysThemeData.cardEyebrow.fontWeight } : {}),
                          ...(relatedJourneysThemeData.cardEyebrow.fontFamily ? { fontFamily: relatedJourneysThemeData.cardEyebrow.fontFamily } : {}),
                          ...(relatedJourneysThemeData.cardEyebrow.textAlign ? { textAlign: relatedJourneysThemeData.cardEyebrow.textAlign as any } : {}),
                          ...(relatedJourneysThemeData.cardEyebrow.textTransform ? { textTransform: relatedJourneysThemeData.cardEyebrow.textTransform as any } : {}),
                          ...(relatedJourneysThemeData.cardEyebrow.letterSpacing ? { letterSpacing: relatedJourneysThemeData.cardEyebrow.letterSpacing } : {}),
                          ...(relatedJourneysThemeData.cardEyebrow.lineHeight ? { lineHeight: relatedJourneysThemeData.cardEyebrow.lineHeight } : {}),
                          ...(relatedJourneysThemeData.cardEyebrow.margin ? { margin: relatedJourneysThemeData.cardEyebrow.margin } : {}),
                          ...(relatedJourneysThemeData.cardEyebrow.padding ? { padding: relatedJourneysThemeData.cardEyebrow.padding } : {}),
                        } : undefined}
                      >
                        {item.eyebrow}
                      </p>
                      <h3
                        style={relatedJourneysThemeData?.cardTitle && Object.values(relatedJourneysThemeData.cardTitle).some(v => v) ? {
                          ...(relatedJourneysThemeData.cardTitle.color ? { color: relatedJourneysThemeData.cardTitle.color } : {}),
                          ...(relatedJourneysThemeData.cardTitle.backgroundColor ? { backgroundColor: relatedJourneysThemeData.cardTitle.backgroundColor } : {}),
                          ...(relatedJourneysThemeData.cardTitle.fontSize ? { fontSize: relatedJourneysThemeData.cardTitle.fontSize } : {}),
                          ...(relatedJourneysThemeData.cardTitle.fontWeight ? { fontWeight: relatedJourneysThemeData.cardTitle.fontWeight } : {}),
                          ...(relatedJourneysThemeData.cardTitle.fontFamily ? { fontFamily: relatedJourneysThemeData.cardTitle.fontFamily } : {}),
                          ...(relatedJourneysThemeData.cardTitle.textAlign ? { textAlign: relatedJourneysThemeData.cardTitle.textAlign as any } : {}),
                          ...(relatedJourneysThemeData.cardTitle.letterSpacing ? { letterSpacing: relatedJourneysThemeData.cardTitle.letterSpacing } : {}),
                          ...(relatedJourneysThemeData.cardTitle.lineHeight ? { lineHeight: relatedJourneysThemeData.cardTitle.lineHeight } : {}),
                          ...(relatedJourneysThemeData.cardTitle.margin ? { margin: relatedJourneysThemeData.cardTitle.margin } : {}),
                          ...(relatedJourneysThemeData.cardTitle.padding ? { padding: relatedJourneysThemeData.cardTitle.padding } : {}),
                        } : undefined}
                      >
                        {item.title}
                      </h3>
                      <p
                        style={relatedJourneysThemeData?.cardDesc && Object.values(relatedJourneysThemeData.cardDesc).some(v => v) ? {
                          ...(relatedJourneysThemeData.cardDesc.color ? { color: relatedJourneysThemeData.cardDesc.color } : {}),
                          ...(relatedJourneysThemeData.cardDesc.backgroundColor ? { backgroundColor: relatedJourneysThemeData.cardDesc.backgroundColor } : {}),
                          ...(relatedJourneysThemeData.cardDesc.fontSize ? { fontSize: relatedJourneysThemeData.cardDesc.fontSize } : {}),
                          ...(relatedJourneysThemeData.cardDesc.fontWeight ? { fontWeight: relatedJourneysThemeData.cardDesc.fontWeight } : {}),
                          ...(relatedJourneysThemeData.cardDesc.fontFamily ? { fontFamily: relatedJourneysThemeData.cardDesc.fontFamily } : {}),
                          ...(relatedJourneysThemeData.cardDesc.letterSpacing ? { letterSpacing: relatedJourneysThemeData.cardDesc.letterSpacing } : {}),
                          ...(relatedJourneysThemeData.cardDesc.lineHeight ? { lineHeight: relatedJourneysThemeData.cardDesc.lineHeight } : {}),
                          ...(relatedJourneysThemeData.cardDesc.margin ? { margin: relatedJourneysThemeData.cardDesc.margin } : {}),
                          ...(relatedJourneysThemeData.cardDesc.padding ? { padding: relatedJourneysThemeData.cardDesc.padding } : {}),
                        } : undefined}
                      >
                        {item.desc}
                      </p>
                      <span
                        className={"text-link"}
                        style={relatedJourneysThemeData?.cardLink && Object.values(relatedJourneysThemeData.cardLink).some(v => v) ? {
                          ...(relatedJourneysThemeData.cardLink.color ? { color: relatedJourneysThemeData.cardLink.color } : {}),
                          ...(relatedJourneysThemeData.cardLink.backgroundColor ? { backgroundColor: relatedJourneysThemeData.cardLink.backgroundColor } : {}),
                          ...(relatedJourneysThemeData.cardLink.fontSize ? { fontSize: relatedJourneysThemeData.cardLink.fontSize } : {}),
                          ...(relatedJourneysThemeData.cardLink.fontWeight ? { fontWeight: relatedJourneysThemeData.cardLink.fontWeight } : {}),
                          ...(relatedJourneysThemeData.cardLink.fontFamily ? { fontFamily: relatedJourneysThemeData.cardLink.fontFamily } : {}),
                          ...(relatedJourneysThemeData.cardLink.letterSpacing ? { letterSpacing: relatedJourneysThemeData.cardLink.letterSpacing } : {}),
                          ...(relatedJourneysThemeData.cardLink.lineHeight ? { lineHeight: relatedJourneysThemeData.cardLink.lineHeight } : {}),
                          ...(relatedJourneysThemeData.cardLink.margin ? { margin: relatedJourneysThemeData.cardLink.margin } : {}),
                          ...(relatedJourneysThemeData.cardLink.padding ? { padding: relatedJourneysThemeData.cardLink.padding } : {}),
                        } : undefined}
                      >
                        {item.linkText || "Découvrir le parcours →"}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          );
        })()}
        {(() => {
          const cta = {
            eyebrow: ctaData?.eyebrow || DEFAULT_CTA.eyebrow,
            title: ctaData?.title || DEFAULT_CTA.title,
            desc: ctaData?.desc || DEFAULT_CTA.desc,
            buttonText: ctaData?.buttonText || DEFAULT_CTA.buttonText,
            buttonLink: ctaData?.buttonLink || DEFAULT_CTA.buttonLink
          };

          return (
            <section
              className={"page-cta section"}
              style={ctaThemeData?.section && Object.values(ctaThemeData.section).some(v => v) ? {
                ...(ctaThemeData.section.backgroundColor ? { backgroundColor: ctaThemeData.section.backgroundColor } : {}),
                ...(ctaThemeData.section.padding ? { padding: ctaThemeData.section.padding } : {}),
                ...(ctaThemeData.section.margin ? { margin: ctaThemeData.section.margin } : {}),
                ...(ctaThemeData.section.border ? { border: ctaThemeData.section.border } : {}),
                ...(ctaThemeData.section.borderRadius ? { borderRadius: ctaThemeData.section.borderRadius } : {}),
                ...(ctaThemeData.section.width ? { width: ctaThemeData.section.width } : {}),
                ...(ctaThemeData.section.textAlign ? { textAlign: ctaThemeData.section.textAlign as any } : {})
              } : undefined}
            >
              <p
                className={"eyebrow"}
                style={ctaThemeData?.eyebrow && Object.values(ctaThemeData.eyebrow).some(v => v) ? {
                  ...(ctaThemeData.eyebrow.color ? { color: ctaThemeData.eyebrow.color } : {}),
                  ...(ctaThemeData.eyebrow.backgroundColor ? { backgroundColor: ctaThemeData.eyebrow.backgroundColor } : {}),
                  ...(ctaThemeData.eyebrow.fontSize ? { fontSize: ctaThemeData.eyebrow.fontSize } : {}),
                  ...(ctaThemeData.eyebrow.fontWeight ? { fontWeight: ctaThemeData.eyebrow.fontWeight } : {}),
                  ...(ctaThemeData.eyebrow.fontFamily ? { fontFamily: ctaThemeData.eyebrow.fontFamily } : {}),
                  ...(ctaThemeData.eyebrow.textAlign ? { textAlign: ctaThemeData.eyebrow.textAlign as any } : {}),
                  ...(ctaThemeData.eyebrow.textTransform ? { textTransform: ctaThemeData.eyebrow.textTransform as any } : {}),
                  ...(ctaThemeData.eyebrow.letterSpacing ? { letterSpacing: ctaThemeData.eyebrow.letterSpacing } : {}),
                  ...(ctaThemeData.eyebrow.lineHeight ? { lineHeight: ctaThemeData.eyebrow.lineHeight } : {}),
                  ...(ctaThemeData.eyebrow.margin ? { margin: ctaThemeData.eyebrow.margin } : {}),
                  ...(ctaThemeData.eyebrow.padding ? { padding: ctaThemeData.eyebrow.padding } : {})
                } : undefined}
              >
                {cta.eyebrow}
              </p>
              <h2
                style={ctaThemeData?.title && Object.values(ctaThemeData.title).some(v => v) ? {
                  ...(ctaThemeData.title.color ? { color: ctaThemeData.title.color } : {}),
                  ...(ctaThemeData.title.backgroundColor ? { backgroundColor: ctaThemeData.title.backgroundColor } : {}),
                  ...(ctaThemeData.title.fontSize ? { fontSize: ctaThemeData.title.fontSize } : {}),
                  ...(ctaThemeData.title.fontWeight ? { fontWeight: ctaThemeData.title.fontWeight } : {}),
                  ...(ctaThemeData.title.fontFamily ? { fontFamily: ctaThemeData.title.fontFamily } : {}),
                  ...(ctaThemeData.title.textAlign ? { textAlign: ctaThemeData.title.textAlign as any } : {}),
                  ...(ctaThemeData.title.letterSpacing ? { letterSpacing: ctaThemeData.title.letterSpacing } : {}),
                  ...(ctaThemeData.title.lineHeight ? { lineHeight: ctaThemeData.title.lineHeight } : {}),
                  ...(ctaThemeData.title.margin ? { margin: ctaThemeData.title.margin } : {}),
                  ...(ctaThemeData.title.padding ? { padding: ctaThemeData.title.padding } : {})
                } : undefined}
              >
                {cta.title}
              </h2>
              <p
                style={ctaThemeData?.desc && Object.values(ctaThemeData.desc).some(v => v) ? {
                  ...(ctaThemeData.desc.color ? { color: ctaThemeData.desc.color } : {}),
                  ...(ctaThemeData.desc.backgroundColor ? { backgroundColor: ctaThemeData.desc.backgroundColor } : {}),
                  ...(ctaThemeData.desc.fontSize ? { fontSize: ctaThemeData.desc.fontSize } : {}),
                  ...(ctaThemeData.desc.fontWeight ? { fontWeight: ctaThemeData.desc.fontWeight } : {}),
                  ...(ctaThemeData.desc.fontFamily ? { fontFamily: ctaThemeData.desc.fontFamily } : {}),
                  ...(ctaThemeData.desc.letterSpacing ? { letterSpacing: ctaThemeData.desc.letterSpacing } : {}),
                  ...(ctaThemeData.desc.lineHeight ? { lineHeight: ctaThemeData.desc.lineHeight } : {}),
                  ...(ctaThemeData.desc.margin ? { margin: ctaThemeData.desc.margin } : {}),
                  ...(ctaThemeData.desc.padding ? { padding: ctaThemeData.desc.padding } : {})
                } : undefined}
              >
                {cta.desc}
              </p>
              <a
                className={"button gold"}
                href={cta.buttonLink}
                style={ctaThemeData?.button && Object.values(ctaThemeData.button).some(v => v) ? {
                  ...(ctaThemeData.button.color ? { color: ctaThemeData.button.color } : {}),
                  ...(ctaThemeData.button.backgroundColor ? { backgroundColor: ctaThemeData.button.backgroundColor } : {}),
                  ...(ctaThemeData.button.fontSize ? { fontSize: ctaThemeData.button.fontSize } : {}),
                  ...(ctaThemeData.button.fontWeight ? { fontWeight: ctaThemeData.button.fontWeight } : {}),
                  ...(ctaThemeData.button.fontFamily ? { fontFamily: ctaThemeData.button.fontFamily } : {}),
                  ...(ctaThemeData.button.letterSpacing ? { letterSpacing: ctaThemeData.button.letterSpacing } : {}),
                  ...(ctaThemeData.button.lineHeight ? { lineHeight: ctaThemeData.button.lineHeight } : {}),
                  ...(ctaThemeData.button.margin ? { margin: ctaThemeData.button.margin } : {}),
                  ...(ctaThemeData.button.padding ? { padding: ctaThemeData.button.padding } : {}),
                  ...(ctaThemeData.button.border ? { border: ctaThemeData.button.border } : {}),
                  ...(ctaThemeData.button.borderRadius ? { borderRadius: ctaThemeData.button.borderRadius } : {})
                } : undefined}
              >
                {cta.buttonText}
              </a>
            </section>
          );
        })()}
        {(() => {
          const why = {
            eyebrow: whyIndeoraData?.eyebrow || DEFAULT_WHY_INDEORA.eyebrow,
            title: whyIndeoraData?.title || DEFAULT_WHY_INDEORA.title,
            titleHighlight: whyIndeoraData?.titleHighlight || DEFAULT_WHY_INDEORA.titleHighlight,
            linkText: whyIndeoraData?.linkText || DEFAULT_WHY_INDEORA.linkText,
            linkUrl: whyIndeoraData?.linkUrl || DEFAULT_WHY_INDEORA.linkUrl,
            features: (whyIndeoraData?.features && whyIndeoraData.features.length > 0)
              ? whyIndeoraData.features
              : [
                  {
                    title: "Experts locaux",
                    desc: "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
                    illustrationClass: "why-illustration-1",
                    icon: "/why-icon-local.svg"
                  },
                  {
                    title: "Voyages sur mesure",
                    desc: "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
                    illustrationClass: "why-illustration-2",
                    icon: "/why-icon-tailored.svg"
                  },
                  {
                    title: "Guides privés",
                    desc: "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
                    illustrationClass: "why-illustration-3",
                    icon: "/why-icon-guides.svg"
                  },
                  {
                    title: "Assistance voyage 24h/24 et 7j/7",
                    desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
                    illustrationClass: "why-illustration-4",
                    icon: "/why-icon-assistance.svg"
                  }
                ]
          };

          return (
            <section
              className={"why-indeora section"}
              aria-label={"Pourquoi voyager avec Indeora"}
              style={whyIndeoraThemeData?.section && Object.values(whyIndeoraThemeData.section).some(v => v) ? {
                ...(whyIndeoraThemeData.section.backgroundColor ? { backgroundColor: whyIndeoraThemeData.section.backgroundColor } : {}),
                ...(whyIndeoraThemeData.section.padding ? { padding: whyIndeoraThemeData.section.padding } : {}),
                ...(whyIndeoraThemeData.section.margin ? { margin: whyIndeoraThemeData.section.margin } : {}),
                ...(whyIndeoraThemeData.section.border ? { border: whyIndeoraThemeData.section.border } : {}),
                ...(whyIndeoraThemeData.section.borderRadius ? { borderRadius: whyIndeoraThemeData.section.borderRadius } : {}),
                ...(whyIndeoraThemeData.section.width ? { width: whyIndeoraThemeData.section.width } : {})
              } : undefined}
            >
              <div
                className={"why-heading"}
                style={whyIndeoraThemeData?.heading && Object.values(whyIndeoraThemeData.heading).some(v => v) ? {
                  ...(whyIndeoraThemeData.heading.backgroundColor ? { backgroundColor: whyIndeoraThemeData.heading.backgroundColor } : {}),
                  ...(whyIndeoraThemeData.heading.margin ? { margin: whyIndeoraThemeData.heading.margin } : {}),
                  ...(whyIndeoraThemeData.heading.padding ? { padding: whyIndeoraThemeData.heading.padding } : {}),
                  ...(whyIndeoraThemeData.heading.gap ? { gap: whyIndeoraThemeData.heading.gap } : {})
                } : undefined}
              >
                <div>
                  <p
                    className={"eyebrow"}
                    style={whyIndeoraThemeData?.headerEyebrow && Object.values(whyIndeoraThemeData.headerEyebrow).some(v => v) ? {
                      ...(whyIndeoraThemeData.headerEyebrow.color ? { color: whyIndeoraThemeData.headerEyebrow.color } : {}),
                      ...(whyIndeoraThemeData.headerEyebrow.backgroundColor ? { backgroundColor: whyIndeoraThemeData.headerEyebrow.backgroundColor } : {}),
                      ...(whyIndeoraThemeData.headerEyebrow.fontSize ? { fontSize: whyIndeoraThemeData.headerEyebrow.fontSize } : {}),
                      ...(whyIndeoraThemeData.headerEyebrow.fontWeight ? { fontWeight: whyIndeoraThemeData.headerEyebrow.fontWeight } : {}),
                      ...(whyIndeoraThemeData.headerEyebrow.fontFamily ? { fontFamily: whyIndeoraThemeData.headerEyebrow.fontFamily } : {}),
                      ...(whyIndeoraThemeData.headerEyebrow.textAlign ? { textAlign: whyIndeoraThemeData.headerEyebrow.textAlign as any } : {}),
                      ...(whyIndeoraThemeData.headerEyebrow.textTransform ? { textTransform: whyIndeoraThemeData.headerEyebrow.textTransform as any } : {}),
                      ...(whyIndeoraThemeData.headerEyebrow.letterSpacing ? { letterSpacing: whyIndeoraThemeData.headerEyebrow.letterSpacing } : {}),
                      ...(whyIndeoraThemeData.headerEyebrow.lineHeight ? { lineHeight: whyIndeoraThemeData.headerEyebrow.lineHeight } : {}),
                      ...(whyIndeoraThemeData.headerEyebrow.margin ? { margin: whyIndeoraThemeData.headerEyebrow.margin } : {}),
                      ...(whyIndeoraThemeData.headerEyebrow.padding ? { padding: whyIndeoraThemeData.headerEyebrow.padding } : {})
                    } : undefined}
                  >
                    {why.eyebrow}
                  </p>
                  <h2
                    style={whyIndeoraThemeData?.headerTitle && Object.values(whyIndeoraThemeData.headerTitle).some(v => v) ? {
                      ...(whyIndeoraThemeData.headerTitle.color ? { color: whyIndeoraThemeData.headerTitle.color } : {}),
                      ...(whyIndeoraThemeData.headerTitle.backgroundColor ? { backgroundColor: whyIndeoraThemeData.headerTitle.backgroundColor } : {}),
                      ...(whyIndeoraThemeData.headerTitle.fontSize ? { fontSize: whyIndeoraThemeData.headerTitle.fontSize } : {}),
                      ...(whyIndeoraThemeData.headerTitle.fontWeight ? { fontWeight: whyIndeoraThemeData.headerTitle.fontWeight } : {}),
                      ...(whyIndeoraThemeData.headerTitle.fontFamily ? { fontFamily: whyIndeoraThemeData.headerTitle.fontFamily } : {}),
                      ...(whyIndeoraThemeData.headerTitle.textAlign ? { textAlign: whyIndeoraThemeData.headerTitle.textAlign as any } : {}),
                      ...(whyIndeoraThemeData.headerTitle.letterSpacing ? { letterSpacing: whyIndeoraThemeData.headerTitle.letterSpacing } : {}),
                      ...(whyIndeoraThemeData.headerTitle.lineHeight ? { lineHeight: whyIndeoraThemeData.headerTitle.lineHeight } : {}),
                      ...(whyIndeoraThemeData.headerTitle.margin ? { margin: whyIndeoraThemeData.headerTitle.margin } : {}),
                      ...(whyIndeoraThemeData.headerTitle.padding ? { padding: whyIndeoraThemeData.headerTitle.padding } : {})
                    } : undefined}
                  >
                    {why.title}
                    <em>
                      {why.titleHighlight}
                    </em>
                  </h2>
                </div>
                <a
                  className={"text-link"}
                  href={why.linkUrl}
                  style={whyIndeoraThemeData?.headerLink && Object.values(whyIndeoraThemeData.headerLink).some(v => v) ? {
                    ...(whyIndeoraThemeData.headerLink.color ? { color: whyIndeoraThemeData.headerLink.color } : {}),
                    ...(whyIndeoraThemeData.headerLink.backgroundColor ? { backgroundColor: whyIndeoraThemeData.headerLink.backgroundColor } : {}),
                    ...(whyIndeoraThemeData.headerLink.fontSize ? { fontSize: whyIndeoraThemeData.headerLink.fontSize } : {}),
                    ...(whyIndeoraThemeData.headerLink.fontWeight ? { fontWeight: whyIndeoraThemeData.headerLink.fontWeight } : {}),
                    ...(whyIndeoraThemeData.headerLink.fontFamily ? { fontFamily: whyIndeoraThemeData.headerLink.fontFamily } : {}),
                    ...(whyIndeoraThemeData.headerLink.letterSpacing ? { letterSpacing: whyIndeoraThemeData.headerLink.letterSpacing } : {}),
                    ...(whyIndeoraThemeData.headerLink.lineHeight ? { lineHeight: whyIndeoraThemeData.headerLink.lineHeight } : {}),
                    ...(whyIndeoraThemeData.headerLink.margin ? { margin: whyIndeoraThemeData.headerLink.margin } : {}),
                    ...(whyIndeoraThemeData.headerLink.padding ? { padding: whyIndeoraThemeData.headerLink.padding } : {})
                  } : undefined}
                >
                  {why.linkText}
                </a>
              </div>
              <div
                className={"why-grid"}
                style={whyIndeoraThemeData?.grid && Object.values(whyIndeoraThemeData.grid).some(v => v) ? {
                  ...(whyIndeoraThemeData.grid.gap ? { gap: whyIndeoraThemeData.grid.gap } : {}),
                  ...(whyIndeoraThemeData.grid.margin ? { margin: whyIndeoraThemeData.grid.margin } : {}),
                  ...(whyIndeoraThemeData.grid.padding ? { padding: whyIndeoraThemeData.grid.padding } : {})
                } : undefined}
              >
                {why.features.map((feature: any, idx: number) => (
                  <article
                    key={idx}
                    style={whyIndeoraThemeData?.card && Object.values(whyIndeoraThemeData.card).some(v => v) ? {
                      ...(whyIndeoraThemeData.card.backgroundColor ? { backgroundColor: whyIndeoraThemeData.card.backgroundColor } : {}),
                      ...(whyIndeoraThemeData.card.padding ? { padding: whyIndeoraThemeData.card.padding } : {}),
                      ...(whyIndeoraThemeData.card.margin ? { margin: whyIndeoraThemeData.card.margin } : {}),
                      ...(whyIndeoraThemeData.card.border ? { border: whyIndeoraThemeData.card.border } : {}),
                      ...(whyIndeoraThemeData.card.borderRadius ? { borderRadius: whyIndeoraThemeData.card.borderRadius } : {}),
                      ...(whyIndeoraThemeData.card.textAlign ? { textAlign: whyIndeoraThemeData.card.textAlign as any } : {})
                    } : undefined}
                  >
                    <span
                      className={`why-illustration ${feature.illustrationClass || `why-illustration-${(idx % 4) + 1}`}`}
                      style={{
                        ...(feature.icon ? { backgroundImage: `url(${feature.icon})` } : {}),
                        ...(whyIndeoraThemeData?.icon && Object.values(whyIndeoraThemeData.icon).some(v => v) ? {
                          ...(whyIndeoraThemeData.icon.width ? { width: whyIndeoraThemeData.icon.width } : {}),
                          ...(whyIndeoraThemeData.icon.height ? { height: whyIndeoraThemeData.icon.height } : {}),
                          ...(whyIndeoraThemeData.icon.borderRadius ? { borderRadius: whyIndeoraThemeData.icon.borderRadius } : {}),
                          ...(whyIndeoraThemeData.icon.margin ? { margin: whyIndeoraThemeData.icon.margin } : {}),
                          ...(whyIndeoraThemeData.icon.padding ? { padding: whyIndeoraThemeData.icon.padding } : {}),
                          ...(whyIndeoraThemeData.icon.backgroundColor ? { backgroundColor: whyIndeoraThemeData.icon.backgroundColor } : {})
                        } : {})
                      }}
                      aria-hidden={"true"}
                    >
                    </span>
                    <h3
                      style={whyIndeoraThemeData?.cardTitle && Object.values(whyIndeoraThemeData.cardTitle).some(v => v) ? {
                        ...(whyIndeoraThemeData.cardTitle.color ? { color: whyIndeoraThemeData.cardTitle.color } : {}),
                        ...(whyIndeoraThemeData.cardTitle.backgroundColor ? { backgroundColor: whyIndeoraThemeData.cardTitle.backgroundColor } : {}),
                        ...(whyIndeoraThemeData.cardTitle.fontSize ? { fontSize: whyIndeoraThemeData.cardTitle.fontSize } : {}),
                        ...(whyIndeoraThemeData.cardTitle.fontWeight ? { fontWeight: whyIndeoraThemeData.cardTitle.fontWeight } : {}),
                        ...(whyIndeoraThemeData.cardTitle.fontFamily ? { fontFamily: whyIndeoraThemeData.cardTitle.fontFamily } : {}),
                        ...(whyIndeoraThemeData.cardTitle.textAlign ? { textAlign: whyIndeoraThemeData.cardTitle.textAlign as any } : {}),
                        ...(whyIndeoraThemeData.cardTitle.letterSpacing ? { letterSpacing: whyIndeoraThemeData.cardTitle.letterSpacing } : {}),
                        ...(whyIndeoraThemeData.cardTitle.lineHeight ? { lineHeight: whyIndeoraThemeData.cardTitle.lineHeight } : {}),
                        ...(whyIndeoraThemeData.cardTitle.margin ? { margin: whyIndeoraThemeData.cardTitle.margin } : {}),
                        ...(whyIndeoraThemeData.cardTitle.padding ? { padding: whyIndeoraThemeData.cardTitle.padding } : {})
                      } : undefined}
                    >
                      {feature.title}
                    </h3>
                    <p
                      style={whyIndeoraThemeData?.cardDesc && Object.values(whyIndeoraThemeData.cardDesc).some(v => v) ? {
                        ...(whyIndeoraThemeData.cardDesc.color ? { color: whyIndeoraThemeData.cardDesc.color } : {}),
                        ...(whyIndeoraThemeData.cardDesc.backgroundColor ? { backgroundColor: whyIndeoraThemeData.cardDesc.backgroundColor } : {}),
                        ...(whyIndeoraThemeData.cardDesc.fontSize ? { fontSize: whyIndeoraThemeData.cardDesc.fontSize } : {}),
                        ...(whyIndeoraThemeData.cardDesc.fontWeight ? { fontWeight: whyIndeoraThemeData.cardDesc.fontWeight } : {}),
                        ...(whyIndeoraThemeData.cardDesc.fontFamily ? { fontFamily: whyIndeoraThemeData.cardDesc.fontFamily } : {}),
                        ...(whyIndeoraThemeData.cardDesc.textAlign ? { textAlign: whyIndeoraThemeData.cardDesc.textAlign as any } : {}),
                        ...(whyIndeoraThemeData.cardDesc.letterSpacing ? { letterSpacing: whyIndeoraThemeData.cardDesc.letterSpacing } : {}),
                        ...(whyIndeoraThemeData.cardDesc.lineHeight ? { lineHeight: whyIndeoraThemeData.cardDesc.lineHeight } : {}),
                        ...(whyIndeoraThemeData.cardDesc.margin ? { margin: whyIndeoraThemeData.cardDesc.margin } : {}),
                        ...(whyIndeoraThemeData.cardDesc.padding ? { padding: whyIndeoraThemeData.cardDesc.padding } : {})
                      } : undefined}
                    >
                      {feature.desc}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          );
        })()}
      </main>
      <footer className={"refined-footer"}>
        <div className={"footer-columns"}>
          <div className={"footer-story"}>
            <span className={"footer-rule"}>
            </span>
            <h2>
              {"Votre passage vers l’Inde"}
            </h2>
            <p>
              {"Voyages sur mesure en Inde,"}
              <br />
              {"imaginés par une équipe locale"}
              <br />
              {"francophone."}
            </p>
            <a className={"footer-brand"} href={"/"}>
              <img src={"/indeora-logo-lossless.webp"} alt={"Indeora Voyages · Voyage autrement"} width={"6276"} height={"2779"} decoding={"async"} />
            </a>
            <nav className={"footer-social"} aria-label={"Réseaux sociaux"}>
              <a href={"https://www.facebook.com/media/set/?vanity=indeoravoyages&set=a.2006487319457629"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Indeora Voyages sur Facebook"}>
                <img src={"/brand-facebook.svg"} alt={"Facebook"} width={"24"} height={"24"} loading={"lazy"} />
              </a>
              <a href={"https://www.instagram.com/indeoravoyages/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Indeora Voyages sur Instagram"}>
                <img src={"/brand-instagram.svg"} alt={"Instagram"} width={"24"} height={"24"} loading={"lazy"} />
              </a>
            </nav>
          </div>
          <nav aria-label={"Voyages et destinations"}>
            <h3>
              {"Explorer"}
            </h3>
            <a href={"/destinations"}>
              {"Nos destinations"}
            </a>
            <a href={"/voyages"}>
              {"La collection"}
            </a>
            <a href={"/inspirations"}>
              {"Inspirations & festivals"}
            </a>
            <a href={"/voyage-sur-mesure"}>
              {"Voyage sur mesure"}
            </a>
            <a href={"/yoga-ayurveda"}>
              {"Yoga & Ayurveda"}
            </a>
            <a href={"/esprit-indeora"}>
              {"L’esprit Indeora"}
            </a>
          </nav>
          <nav aria-label={"Agence et préparation"}>
            <h3>
              {"Préparer votre voyage"}
            </h3>
            <a href={"/a-propos"}>
              {"Qui sommes-nous ?"}
            </a>
            <a href={"/experiences"}>
              {"Notre façon de voyager"}
            </a>
            <a href={"/conseils-pratiques"}>
              {"Conseils pratiques"}
            </a>
            <a href={"/conditions-de-voyage"}>
              {"Conditions de voyage"}
            </a>
            <a href={"/faq"}>
              {"Questions fréquentes"}
            </a>
            <a href={"/plan-du-site"}>
              {"Toutes les pages"}
            </a>
          </nav>
          <div className={"footer-contact"}>
            <h3>
              {"Parlons de votre projet"}
            </h3>
            <p>
              {"France & Inde"}
              <br />
              {"Des échanges en français,"}
              <br />
              {"une équipe sur le terrain."}
            </p>
            <a className={"text-link"} href={"mailto:bonjour@indeoravoyages.com"}>
              {"ÉCRIRE À NOTRE ÉQUIPE"}
            </a>
            <a className={"footer-email"} href={"mailto:bonjour@indeoravoyages.com"}>
              {"bonjour@indeoravoyages.com"}
            </a>
            <div className={"footer-phones"}>
              <a href={"https://wa.me/919351421959"}>
                {"Vishnu · Inde"}
                <br />
                <strong>
                  {"+91 93514 21959"}
                </strong>
              </a>
              <a href={"https://wa.me/33754376640"}>
                {"Xavier · France"}
                <br />
                <strong>
                  {"+33 7 54 37 66 40"}
                </strong>
              </a>
              <a href={"mailto:xavier@indeoravoyages.com"}>
                {"xavier@indeoravoyages.com"}
              </a>
            </div>
          </div>
        </div>
        <div className={"recognition-row"} aria-label={"Organismes et programmes"}>
          <div className={"recognition-logos"}>
            <img src={"/logo-tids.png"} alt={"IATA TIDS"} loading={"lazy"} width={"180"} height={"180"} decoding={"async"} />
            <img src={"/logo-msme.png"} alt={"MSME"} loading={"lazy"} width={"180"} height={"180"} decoding={"async"} />
            <img src={"/logo-startup.png"} alt={"Startup India"} loading={"lazy"} width={"180"} height={"180"} decoding={"async"} />
          </div>
          <a className={"recognition-back-top"} href={"#page-top"}>
            {"Retour en haut"}
          </a>
        </div>
        <div className={"footer-bottom"}>
          <div className={"footer-meta"}>
            <p>
              {"© 2026 Indeora Voyages Private Limited · Tous droits réservés"}
            </p>
            <a href={"https://www.indeoravoyages.com"} target={"_blank"} rel={"noopener"}>
              {"indeoravoyages.com"}
            </a>
            <span>
              {"FR · Français"}
            </span>
          </div>
          <nav className={"footer-legal-nav"} aria-label={"Informations et liens légaux"}>
            <a href={"/plan-du-site"}>
              {"Plan du site"}
            </a>
            <a href={"/conditions-de-voyage"}>
              {"Conditions de vente"}
            </a>
            <a href={"/cookies"}>
              {"Cookies"}
            </a>
            <a href={"/mentions-legales-cgu"}>
              {"Mentions légales & CGU"}
            </a>
            <button type={"button"} className={"cookie-settings-link"}>
              {"Préférences cookies"}
            </button>
          </nav>
        </div>
        <details className={"credits"}>
          <summary>
            {"Crédits photographiques"}
          </summary>
          <p>
            {"Portraits, visuels yoga et carte : repris du site Indeora Voyages fourni comme référence. Visuels illustratifs pour les séjours de bien-être."}
          </p>
          <p>
            {"Photographies additionnelles recadrées : Ladakh, "}
            <a href={"https://commons.wikimedia.org/wiki/File:Thiksey_Monastery,_Ladakh,_India_(2011).jpg"}>
              {"Siddharthguj"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by/3.0/"}>
              {"CC BY 3.0"}
            </a>
            {" ; Varanasi, "}
            <a href={"https://commons.wikimedia.org/wiki/File:Varanasi_ghats_from_opposite_bank_of_Ganges.jpg"}>
              {"neverbutterfly"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by/2.0/"}>
              {"CC BY 2.0"}
            </a>
            {" ; Holi, "}
            <a href={"https://commons.wikimedia.org/wiki/File:Holi_festival%E2%80%94colors,_joy,_and_the_spirit_of_togetherness.jpg"}>
              {"Imghosh anjan"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by-sa/4.0/"}>
              {"CC BY-SA 4.0"}
            </a>
            {"."}
          </p>
          <p>
            {"Visuels de référence extraits de la capture et de l’enregistrement fournis. Taj Mahal : "}
            <a href={"https://commons.wikimedia.org/wiki/File:Taj_Mahal_from_Mehtab_Bagh_3.jpg"}>
              {"Rangan Datta Wiki"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by-sa/4.0/"}>
              {"CC BY-SA 4.0"}
            </a>
            {". Jaipur : "}
            <a href={"https://commons.wikimedia.org/wiki/File:Hawa_Mahal_east_facade_(14-07-2022).jpg"}>
              {"Chainwit."}
            </a>
            {", CC BY-SA 4.0. Kerala : "}
            <a href={"https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_River,_India.jpg"}>
              {"Vyacheslav Argenberg"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by/4.0/"}>
              {"CC BY 4.0"}
            </a>
            {". Cadrages adaptés."}
          </p>
        </details>
      </footer>
      <a className={"floating-contact"} href={"/creer-mon-voyage"}>
        <span>
          {"Votre voyage commence ici"}
        </span>
        <strong>
          {"PARLONS-EN"}
        </strong>
      </a>
    </>
  );
}
