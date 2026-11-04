import type { Metadata } from "next";

import PageBehaviour from "../../_components/PageBehaviour";

export const metadata: Metadata = {
  title: "Ladakh et Himalaya : histoire, vallées et culture | Indeora",
  description:
    "Grands espaces et monastères invitent à ralentir. Un voyage d’altitude demande du temps, une préparation individuelle et un programme adapté aux conditions.",
};

const behaviour = {
  "bodyClass": "general-page",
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

export default function Page({
  heroData,
  heroTheme,
  postageData,
  postageTheme,
  navLinks,
  navTheme,
  regionData,
  regionTheme,
  geographieData,
  geographieTheme,
  histoireData,
  histoireTheme,
  lieuxData,
  lieuxTheme,
  tripsHeaderData,
  tripsHeaderTheme,
  saveursData,
  saveursTheme,
  vieLocaleData,
  vieLocaleTheme,
  preparerData,
  preparerTheme,
  reperesData,
  reperesTheme,
  cardsData,
  cardsTheme,
  ctaData,
  ctaTheme,
  whyData,
  whyTheme
}: {
  heroData?: any;
  heroTheme?: any;
  postageData?: any;
  postageTheme?: any;
  navLinks?: any[];
  navTheme?: any;
  regionData?: any;
  regionTheme?: any;
  geographieData?: any;
  geographieTheme?: any;
  histoireData?: any;
  histoireTheme?: any;
  lieuxData?: any;
  lieuxTheme?: any;
  tripsHeaderData?: any;
  tripsHeaderTheme?: any;
  saveursData?: any;
  saveursTheme?: any;
  vieLocaleData?: any;
  vieLocaleTheme?: any;
  preparerData?: any;
  preparerTheme?: any;
  reperesData?: any;
  reperesTheme?: any;
  cardsData?: any[];
  cardsTheme?: any[];
  ctaData?: any;
  ctaTheme?: any;
  whyData?: any;
  whyTheme?: any;
}) {
  const getStyleObj = (s: any) => {
    if (!s) return {};
    const style: Record<string, string> = {};
    Object.keys(s).forEach((key) => {
      if (s[key] && s[key] !== '') {
        style[key] = s[key];
      }
    });
    return style;
  };

  const defaultLinks = [
    { label: "La région", url: "#comprendre" },
    { label: "Géographie", url: "#geographie" },
    { label: "Histoire", url: "#histoire" },
    { label: "Lieux à visiter", url: "#lieux" },
    { label: "Saveurs", url: "#saveurs" },
    { label: "Vie locale", url: "#vie-locale" },
    { label: "Préparer le voyage", url: "#preparer" },
    { label: "Idées de voyage", url: "#idees-voyage" }
  ];

  const links = navLinks && navLinks.length > 0 ? navLinks : defaultLinks;

    const defaultCards = [
    {
      link: "/ladakh-route",
      image: "/ladakh-opt-960.webp",
      alt: "Vers le Ladakh, par la route",
      eyebrow: "Route de montagne",
      title: "Vers le Ladakh, par la route",
      desc: "Amritsar, Manali et Jispa jusqu’à Leh.",
      linkText: "Découvrir ce voyage"
    },
    {
      link: "/ladakh-essentiel",
      image: "/ladakh-opt-960.webp",
      alt: "Le Ladakh, l’essentiel",
      eyebrow: "Vallées & monastères",
      title: "Le Ladakh, l’essentiel",
      desc: "Leh, Nubra et Pangong, selon les conditions.",
      linkText: "Découvrir ce voyage"
    }
  ];

  const cards = cardsData && cardsData.length > 0 ? cardsData : defaultCards;

  return (
    <>
      <link rel="stylesheet" href={"/style.css"} />
      <link rel="stylesheet" href={"/signature.css"} />
      <link rel="stylesheet" href={"/destination-guide.css"} />
      <link rel="stylesheet" href={"/indeora-chat.css"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/himalaya-ladakh.html#page\", \"url\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/himalaya-ladakh.html\", \"name\": \"Ladakh et Himalaya : histoire, vallées et culture | Indeora\", \"description\": \"Découvrez le Tamil Nadu, le Kerala et le Karnataka : histoire, géographie, villes, temples, backwaters, gastronomie et rencontres locales.\", \"inLanguage\": \"fr\", \"isPartOf\": {\"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/#website\"}, \"keywords\": \"voyage Ladakh, Himalaya indien, culture Ladakh, Leh Nubra Pangong, monastères Ladakh\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Destinations\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/destinations.html\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Inde du Sud\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/himalaya-ladakh.html\"}]}]}" }} />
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
        <section className={"page-hero"} style={getStyleObj(heroTheme?.section)}>
          <nav className={"hero-breadcrumbs"} aria-label={"Fil d’Ariane"} style={getStyleObj(heroTheme?.breadcrumbs)}>
            <a href={"/"} style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {heroData?.breadcrumbHome || "Accueil"}
            </a>
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {"/"}
            </span>
            <a href={"/destinations"} style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {heroData?.breadcrumbDestinations || "Destinations"}
            </a>
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {"/"}
            </span>
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {heroData?.breadcrumbText || "Himalaya & Ladakh"}
            </span>
          </nav>
          <img
            src={heroData?.image || "/ladakh-opt-1600.webp"}
            alt={heroData?.imageAlt || "L’horizon prend de la hauteur."}
            width={"2048"}
            height={"1149"}
            decoding={"async"}
            fetchPriority={"high"}
            srcSet={`${heroData?.image || "/ladakh-opt-1600.webp"} 1600w`}
            sizes={"100vw"}
            style={getStyleObj(heroTheme?.image)}
          />
          <div style={getStyleObj(heroTheme?.content)}>
            <p className={"eyebrow"} style={getStyleObj(heroTheme?.eyebrow)}>
              {heroData?.eyebrow || "DESTINATION · Ladakh · Himalaya"}
            </p>
            <h1 style={getStyleObj(heroTheme?.title)}>
              {heroData?.title ? (
                heroData.title.includes('\n') ? (
                  heroData.title.split('\n').map((part: string, idx: number) => (
                    <span key={idx}>
                      {idx === 0 ? part : <em style={{ color: 'inherit' }}>{part}</em>}
                      {idx < heroData.title.split('\n').length - 1 && <br />}
                    </span>
                  ))
                ) : (
                  heroData.title
                )
              ) : (
                <>
                  {"L’horizon"}
                  <br />
                  <em style={{ color: 'inherit' }}>
                    {"prend de la hauteur."}
                  </em>
                </>
              )}
            </h1>
            <p style={getStyleObj(heroTheme?.desc)}>
              {heroData?.desc || "Grands espaces et monastères invitent à ralentir. Un voyage d’altitude demande du temps, une préparation individuelle et un programme adapté aux conditions."}
            </p>
          </div>
        </section>
        <section className={"postage-strip"} aria-label={"Notre signature"} style={getStyleObj(postageTheme?.section)}>
          <div className={"postage-copy"} style={getStyleObj(postageTheme?.copy)}>
            <p className={"eyebrow"} style={getStyleObj(postageTheme?.eyebrow)}>
              {postageData?.eyebrow || "VOYAGER AUTREMENT"}
            </p>
            <h2 style={getStyleObj(postageTheme?.title)}>
              {postageData?.title || "L’Inde commence là où les itinéraires s’arrêtent."}
            </h2>
            <p style={getStyleObj(postageTheme?.desc)}>
              {postageData?.desc || "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."}
            </p>
          </div>
          <div className={"postage-seal original-indeora-stamp"} aria-hidden={"true"} style={getStyleObj(postageTheme?.seal)}>
          </div>
        </section>
        <nav className={"reading-index destination-guide-index"} aria-label={"Sommaire de la destination"} style={getStyleObj(navTheme?.nav)}>
          {links.map((item, idx) => (
            <a
              key={idx}
              href={item.url || "#"}
              style={getStyleObj(navTheme?.link)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <section 
          className={"page-text section destination-guide"} 
          id={"comprendre"}
          style={getStyleObj(regionTheme?.section)}
        >
          {regionData?.image ? (
            <div className={"destination-chapter-heading"} style={getStyleObj(regionTheme?.heading)}>
              <h2 style={getStyleObj(regionTheme?.title)}>
                {regionData?.title || "Le Ladakh, une autre manière d’habiter la montagne."}
              </h2>
              <figure className={"destination-chapter-photo"} style={getStyleObj(regionTheme?.photo)}>
                <img 
                  src={regionData.image} 
                  alt={regionData?.imageAlt || regionData?.title || "Le monastère de Thiksey et les montagnes du Ladakh."} 
                  width={"942"} 
                  height={"698"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                  style={getStyleObj(regionTheme?.image)}
                />
                {regionData?.caption && (
                  <figcaption style={getStyleObj(regionTheme?.caption)}>
                    {regionData.caption}
                  </figcaption>
                )}
              </figure>
            </div>
          ) : (
            <h2 style={getStyleObj(regionTheme?.title)}>
              {regionData?.title || "Le Ladakh, une autre manière d’habiter la montagne."}
            </h2>
          )}
          <div style={getStyleObj(regionTheme?.content)}>
            <p style={getStyleObj(regionTheme?.desc1)}>
              {regionData?.desc1 || "Le Ladakh est un territoire de haute altitude du nord de l’Inde. Des vallées cultivées, des montagnes minérales et des monastères composent un paysage qui surprend souvent après les villes du pays. L’eau, les saisons et les distances y déterminent fortement la vie quotidienne. Ce voyage convient aux amateurs de grands espaces, d’histoire et de rencontres, prêts à avancer lentement."}
            </p>
            <p style={getStyleObj(regionTheme?.desc2)}>
              {regionData?.desc2 || "L’Himalaya est une vaste chaîne qui traverse plusieurs pays ; le Ladakh n’en représente qu’une partie. Dans nos propositions, une arrivée par la route peut aussi faire découvrir le Punjab et l’Himachal Pradesh avant Leh. Amritsar n’est pas au Ladakh, et Manali se trouve dans l’Himachal Pradesh. Comprendre ces différences aide à choisir entre une traversée et un séjour centré sur les vallées ladakhies."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"geographie"}
          style={getStyleObj(geographieTheme?.section)}
        >
          {geographieData?.image ? (
            <div className={"destination-chapter-heading"} style={getStyleObj(geographieTheme?.heading)}>
              <h2 style={getStyleObj(geographieTheme?.title)}>
                {geographieData?.title || "Situer les vallées, l’Indus et les hauts plateaux."}
              </h2>
              <figure className={"destination-chapter-photo"} style={getStyleObj(geographieTheme?.photo)}>
                <img 
                  src={geographieData.image} 
                  alt={geographieData?.imageAlt || geographieData?.caption || "La vallée de Nubra : reliefs minéraux et terres habitées."} 
                  width={"942"} 
                  height={"576"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                  style={getStyleObj(geographieTheme?.image)}
                />
                {geographieData?.caption && (
                  <figcaption style={getStyleObj(geographieTheme?.caption)}>
                    {geographieData.caption}
                  </figcaption>
                )}
              </figure>
            </div>
          ) : (
            <h2 style={getStyleObj(geographieTheme?.title)}>
              {geographieData?.title || "Situer les vallées, l’Indus et les hauts plateaux."}
            </h2>
          )}
          <div style={getStyleObj(geographieTheme?.content)}>
            <p style={getStyleObj(geographieTheme?.desc1)}>
              {geographieData?.desc1 || "L’administration du Ladakh indique une superficie d’environ 59 146 km² pour le territoire qu’elle administre. Le Ladakh est un territoire de l’Union depuis le 31 octobre 2019, séparé de l’ancien État du Jammu-et-Cachemire. Il est voisin de l’Himachal Pradesh au sud et du Jammu-et-Cachemire à l’ouest ; ses zones frontalières au nord et à l’est sont sensibles et certaines limites sont disputées."}
            </p>
            <p style={getStyleObj(geographieTheme?.desc2)}>
              {geographieData?.desc2 || "Les reliefs associent Himalaya, chaîne du Ladakh et Karakoram. L’Indus traverse le territoire et nourrit des vallées où se concentrent villages et cultures. La faible pluviométrie explique l’aspect de désert d’altitude. Les torrents issus de la fonte des neiges et les systèmes d’irrigation rendent possibles champs, vergers et jardins dans les endroits habités."}
            </p>
            <p style={getStyleObj(geographieTheme?.desc3)}>
              {geographieData?.desc3 || "Leh se situe autour de 3 500 mètres d’altitude. La vallée de Nubra, les hauts plateaux du Changthang et le Zanskar ont chacun leurs caractéristiques. Un col élevé n’est pas une attraction à collectionner : son franchissement doit être cohérent avec l’acclimatation, les conditions et le programme. Les kilomètres donnent une idée incomplète des temps de déplacement."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"histoire"}
          style={getStyleObj(histoireTheme?.section)}
        >
          {histoireData?.image ? (
            <div className={"destination-chapter-heading"} style={getStyleObj(histoireTheme?.heading)}>
              <h2 style={getStyleObj(histoireTheme?.title)}>
                {histoireData?.title || "Un carrefour entre vallées et routes caravanières."}
              </h2>
              <figure className={"destination-chapter-photo"} style={getStyleObj(histoireTheme?.photo)}>
                <img 
                  src={histoireData.image} 
                  alt={histoireData?.imageAlt || "Histoire du Ladakh"} 
                  width={"1200"} 
                  height={"799"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                  style={getStyleObj(histoireTheme?.image)}
                />
                {histoireData?.caption && (
                  <figcaption style={getStyleObj(histoireTheme?.caption)}>
                    {histoireData.caption}
                  </figcaption>
                )}
              </figure>
            </div>
          ) : (
            <div className={"destination-chapter-heading"} style={{ display: 'block', ...(getStyleObj(histoireTheme?.heading) || {}) }}>
              <h2 style={getStyleObj(histoireTheme?.title)}>
                {histoireData?.title || "Un carrefour entre vallées et routes caravanières."}
              </h2>
            </div>
          )}
          <div style={getStyleObj(histoireTheme?.content)}>
            <p style={getStyleObj(histoireTheme?.desc1)}>
              {histoireData?.desc1 || "L’histoire du Ladakh s’est construite dans les échanges entre le Tibet, le Cachemire, l’Asie centrale et les régions du nord de l’Inde. Marchands, voyageurs et populations des vallées ont fait circuler marchandises, langues et pratiques religieuses. Les influences tibétaines ont profondément marqué les arts et les traditions bouddhiques, sans effacer les autres héritages locaux."}
            </p>
            <p style={getStyleObj(histoireTheme?.desc2)}>
              {histoireData?.desc2 || "Les dynasties royales, notamment les Namgyal, ont développé palais et monastères. Le palais de Leh rappelle le rôle politique de la ville ; les grands ensembles monastiques montrent l’importance des communautés religieuses. Au XIXe siècle, la région est intégrée au royaume dogra du Jammu-et-Cachemire. L’ouverture au tourisme international en 1974 constitue ensuite une étape importante des transformations contemporaines."}
            </p>
            <p style={getStyleObj(histoireTheme?.desc3)}>
              {histoireData?.desc3 || "Le Ladakh n’est pas exclusivement bouddhiste. Il accueille aussi d’importantes communautés musulmanes et d’autres traditions, particulièrement dans l’ouest. Leh, Kargil et les villages n’ont pas tous la même histoire ni la même vie culturelle. Une découverte attentive laisse une place à cette diversité et aux enjeux actuels : eau, agriculture, travail saisonnier et évolution du tourisme."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide destination-city-chapter"} 
          id={"lieux"}
          style={getStyleObj(lieuxTheme?.section)}
        >
          {lieuxData?.image ? (
            <div className={"destination-chapter-heading"} style={getStyleObj(lieuxTheme?.heading)}>
              <h2 style={getStyleObj(lieuxTheme?.title)}>
                {lieuxData?.title || "Que voir, ville par ville ?"}
              </h2>
              <figure className={"destination-chapter-photo"} style={getStyleObj(lieuxTheme?.photo)}>
                <img 
                  src={lieuxData.image} 
                  alt={lieuxData?.imageAlt || lieuxData?.title || "Villes et patrimoine"} 
                  width={"1600"} 
                  height={"1200"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                  style={getStyleObj(lieuxTheme?.image)}
                />
                {lieuxData?.caption && (
                  <figcaption style={getStyleObj(lieuxTheme?.caption)}>
                    {lieuxData.caption}
                  </figcaption>
                )}
              </figure>
            </div>
          ) : (
            <div className={"destination-chapter-heading"} style={{ display: 'block', ...(getStyleObj(lieuxTheme?.heading) || {}) }}>
              <h2 style={getStyleObj(lieuxTheme?.title)}>
                {lieuxData?.title || "Que voir, ville par ville ?"}
              </h2>
            </div>
          )}
          <div style={getStyleObj(lieuxTheme?.content)}>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city1_title || "Leh : premier contact et acclimatation."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city1_desc || "Leh donne une première lecture du Ladakh à travers son palais, ses ruelles et les paysages des environs. Les monuments permettent d’aborder les anciens pouvoirs et les traditions religieuses. Cette étape doit aussi laisser une place au repos : le rythme d’arrivée ne se décide pas uniquement selon les visites souhaitées."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city2_title || "Diskit et la vallée de Nubra : dunes et monastères."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city2_desc || "Le monastère de Diskit constitue un repère culturel dans la vallée de Nubra. Son implantation et les paysages environnants permettent de relier la découverte des traditions bouddhiques à la géographie de cette vallée. Le passage de hauts cols et les conditions d’accès font partie intégrante de la préparation."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city3_title || "Shey, Thiksey et Hemis : les monastères de la haute vallée de l’Indus."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city3_desc || "Thiksey rappelle l’architecture du Potala avec ses terrasses étagées face à la vallée. Hemis abrite de riches collections d’art religieux et accueille des danses sacrées renommées. L’ancien palais de Shey témoigne des premières dynasties. Ces étapes s’abordent dans le calme des matins himalayens."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city4_title || "Alchi, Basgo et Lamayuru : trésors d’art et paysages lunaires."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city4_desc || "Les fresques d’Alchi comptent parmi les plus précieux témoignages de l’art kashmiri-tibétain du XIe siècle. Basgo conserve d’anciennes fortifications en pisé, tandis que Lamayuru impressionne par ses formations géologiques spectaculaires au milieu des reliefs arides."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city5_title || "Pangong Tso et les lacs d’altitude du Changthang."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city5_desc || "S’étendant à plus de 4 200 mètres, le lac Pangong change de teintes selon la lumière du jour. Les plateaux du Changthang offrent une expérience de haute altitude auprès des pasteurs nomades, dans un environnement où la préparation médicale et logistique est primordiale."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city6_title || "Kargil et le Zanskar : au cœur des vallées isolées."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city6_desc || "Kargil offre une lecture du Ladakh différente de celle de Leh, à la rencontre de traditions plurielles. Le Zanskar, longtemps accessible uniquement à pied ou par des pistes exigeantes, dévoile des monastères perchés et une vie pastorale d’une grande authenticité."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city7_title || "Manali, Jispa et la grande traversée himalayenne."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city7_desc || "Rejoindre Leh par la route depuis l’Himachal Pradesh permet une montée graduelle à travers les vallées verdoyantes de Kullu, les forêts de pins, puis les cols lunaires de Baralacha La et Tanglang La, pour une aventure au rythme des saisons montagnardes."}
              </p>
            </article>
            {lieuxData?.city8_title && (
              <article style={getStyleObj(lieuxTheme?.article)}>
                <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                  {lieuxData.city8_title}
                </h3>
                <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                  {lieuxData?.city8_desc}
                </p>
              </article>
            )}
          </div>
        </section>
        <section className={"section"} id={"idees-voyage"} style={getStyleObj(tripsHeaderTheme?.section)}>
          <div className={"section-heading"} style={getStyleObj(tripsHeaderTheme?.heading)}>
            <div>
              <p className={"eyebrow"} style={getStyleObj(tripsHeaderTheme?.eyebrow)}>
                {tripsHeaderData?.eyebrow || "POUR IMAGINER VOTRE PARCOURS"}
              </p>
              <h2 style={getStyleObj(tripsHeaderTheme?.title)}>
                {tripsHeaderData?.title || "Deux idées de voyage dans cette région."}
              </h2>
            </div>
          </div>
          <div className={"page-cards"}>
            {cards.map((card, idx) => {
              const theme = cardsTheme?.[idx];
              return (
                <a key={idx} className={"page-card"} href={card.link || "#"} style={getStyleObj(theme?.card)}>
                  <img
                    src={card.image || "/kerala-opt-960.webp"}
                    alt={card.alt || card.title}
                    loading={"lazy"}
                    width={"4032"}
                    height={"2688"}
                    decoding={"async"}
                    srcSet={`${card.image || "/kerala-opt-960.webp"} 960w`}
                    sizes={"(max-width: 700px) calc(100vw - 44px), 50vw"}
                    style={getStyleObj(theme?.image)}
                  />
                  <div style={getStyleObj(theme?.content)}>
                    <p className={"eyebrow"} style={getStyleObj(theme?.eyebrow)}>
                      {card.eyebrow}
                    </p>
                    <h3 style={getStyleObj(theme?.title)}>
                      {card.title}
                    </h3>
                    <p style={getStyleObj(theme?.desc)}>
                      {card.desc}
                    </p>
                    <span className={"text-link"} style={getStyleObj(theme?.link)}>
                      {card.linkText || "Découvrir ce voyage"}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"saveurs"}
          style={getStyleObj(saveursTheme?.section)}
        >
          <div className={"destination-chapter-heading"} style={getStyleObj(saveursTheme?.heading)}>
            <h2 style={getStyleObj(saveursTheme?.title)}>
              {saveursData?.title || "Les saveurs des vallées."}
            </h2>
            <figure className={"destination-chapter-photo destination-meal-photo"} style={getStyleObj(saveursTheme?.photo)}>
              <img 
                src={saveursData?.image || "/meal-himalaya-ladakh-1200.webp"} 
                alt={saveursData?.imageAlt || "Thukpa photographié à Leh, au Ladakh : une soupe de nouilles tibétaine partagée par les cuisines de l’Himalaya."} 
                width={"1200"} 
                height={"900"} 
                loading={"lazy"} 
                decoding={"async"} 
                style={getStyleObj(saveursTheme?.image)}
              />
              <figcaption style={getStyleObj(saveursTheme?.caption)}>
                {saveursData?.caption || "Thukpa photographié à Leh, au Ladakh : une soupe de nouilles tibétaine partagée par les cuisines de l’Himalaya."}
                {saveursData?.creditText && (
                  saveursData?.creditLink ? (
                    <a href={saveursData.creditLink} target={"_blank"} rel={"noopener noreferrer"} style={getStyleObj(saveursTheme?.creditLink)}>
                      {saveursData.creditText}
                    </a>
                  ) : (
                    <span>{saveursData.creditText}</span>
                  )
                )}
                {!saveursData?.creditText && (
                  <a href={"https://commons.wikimedia.org/wiki/File:Thukpa_(27989841733).jpg"} target={"_blank"} rel={"noopener noreferrer"}>
                    {"Photo : Ashwin Kumar · CC BY-SA 2.0 · format WebP"}
                  </a>
                )}
              </figcaption>
            </figure>
          </div>
          <div style={getStyleObj(saveursTheme?.content)}>
            <p style={getStyleObj(saveursTheme?.desc1)}>
              {saveursData?.desc1 || "La thukpa, soupe de nouilles, et les momos font partie des plats que les voyageurs rencontrent souvent. Les skyu, à base de pâte et de légumes, donnent une autre approche de la cuisine ladakhie. L’orge et la tsampa rappellent les cultures adaptées au milieu ; abricots et produits des vergers sont présents dans plusieurs vallées. Les recettes et les pratiques varient entre familles et communautés."}
            </p>
            <p style={getStyleObj(saveursTheme?.desc2)}>
              {saveursData?.desc2 || "Un thé, un repas préparé dans une maison ou une visite de ferme, lorsqu’ils sont organisés avec les habitants, permettent de comprendre le lien entre cuisine et saisons. Demandez ce qui est cultivé sur place plutôt que de chercher seulement un plat « typique ». La disponibilité de certains ingrédients et le confort des adresses changent selon les secteurs et la période."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide destination-culture-chapter"} 
          id={"vie-locale"}
          style={getStyleObj(vieLocaleTheme?.section)}
        >
          <div className={"destination-chapter-heading"} style={getStyleObj(vieLocaleTheme?.heading)}>
            <h2 style={getStyleObj(vieLocaleTheme?.title)}>
              {vieLocaleData?.title || "Une culture vivante, au-delà des monastères."}
            </h2>
            <figure className={"destination-chapter-photo"} style={getStyleObj(vieLocaleTheme?.photo1)}>
              <img 
                src={vieLocaleData?.image1 || "/culture-himalaya-ladakh-1200.webp"} 
                alt={vieLocaleData?.image1Alt || "Danses masquées au festival de Hemis, au Ladakh."} 
                width={"1200"} 
                height={"700"} 
                loading={"lazy"} 
                decoding={"async"} 
                style={getStyleObj(vieLocaleTheme?.image1)}
              />
              <figcaption style={getStyleObj(vieLocaleTheme?.caption1)}>
                {vieLocaleData?.caption1 || "Danses masquées au festival de Hemis, au Ladakh."}
              </figcaption>
            </figure>
            {vieLocaleData?.image2 && (
              <figure className={"destination-chapter-photo destination-culture-photo"} style={getStyleObj(vieLocaleTheme?.photo2)}>
                <img 
                  src={vieLocaleData.image2} 
                  alt={vieLocaleData?.image2Alt || "Culture et traditions au Ladakh"} 
                  width={"1200"} 
                  height={"873"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  style={getStyleObj(vieLocaleTheme?.image2)}
                />
                {vieLocaleData?.caption2 && (
                  <figcaption style={getStyleObj(vieLocaleTheme?.caption2)}>
                    {vieLocaleData.caption2}
                  </figcaption>
                )}
              </figure>
            )}
          </div>
          <div style={getStyleObj(vieLocaleTheme?.content)}>
            <p style={getStyleObj(vieLocaleTheme?.desc1)}>
              {vieLocaleData?.desc1 || "Les moulins à prières, les stupas et les murs de mani font partie du paysage religieux. Leurs usages s’expliquent avec respect ; on suit les consignes locales plutôt que de les traiter comme des accessoires. Les festivals peuvent inclure danses et cérémonies, mais ils sont d’abord des événements pour les communautés. Les dates se vérifient chaque année."}
            </p>
            <p style={getStyleObj(vieLocaleTheme?.desc2)}>
              {vieLocaleData?.desc2 || "L’agriculture irriguée, l’élevage, le travail de la laine et les échanges entre villages racontent une autre dimension du Ladakh. Une promenade accompagnée dans un village peut permettre de voir l’organisation des champs et de l’eau. Demandez avant toute photographie et choisissez des rencontres consenties. Limiter les déchets et utiliser l’eau avec mesure a ici un effet concret."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"preparer"}
          style={getStyleObj(preparerTheme?.section)}
        >
          <h2 style={getStyleObj(preparerTheme?.title)}>
            {preparerData?.title || "Préparer l’altitude et choisir la saison."}
          </h2>
          <div style={getStyleObj(preparerTheme?.content)}>
            <p style={getStyleObj(preparerTheme?.desc1)}>
              {preparerData?.desc1 || "L’été, souvent de juin à septembre, est la période la plus simple pour de nombreux circuits, mais la route depuis Manali et chaque secteur suivent leurs propres conditions. Mai et octobre peuvent convenir à certaines découvertes avec davantage de froid et de contraintes. L’hiver nécessite une proposition spécifique : hébergements, routes et activités ne fonctionnent pas comme en été."}
            </p>
            <p style={getStyleObj(preparerTheme?.desc2)}>
              {preparerData?.desc2 || "Un séjour d’environ dix à quatorze jours laisse plus de place à la vallée de Leh et à une sélection d’autres secteurs. À l’arrivée à Leh, prévoyez au moins 48 heures de repos complet avant de partir vers des secteurs plus élevés, conformément à l’avis du tourisme local. Demandez aussi un avis médical individualisé avant un voyage d’altitude. Notre programme tient compte de l’acclimatation, sans promettre qu’elle supprime tous les risques. Autorisations, accès, météo et liaisons sont vérifiés avant confirmation ; des étapes peuvent être adaptées sur place."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide destination-guide-sources"} 
          id={"reperes"}
          style={getStyleObj(reperesTheme?.section)}
        >
          <h2 style={getStyleObj(reperesTheme?.title)}>
            {reperesData?.title || "Pour approfondir votre découverte."}
          </h2>
          <div style={getStyleObj(reperesTheme?.content)}>
            <p style={getStyleObj(reperesTheme?.desc)}>
              {reperesData?.desc || "Ces repères s’appuient notamment sur les organismes publics du tourisme et du patrimoine. Les accès, les horaires et les conditions saisonnières sont vérifiés pour votre parcours."}
            </p>
            <nav aria-label={"Sources et guides utiles"} style={getStyleObj(reperesTheme?.nav)}>
              {(reperesData?.links && reperesData.links.length > 0 ? reperesData.links : [
                { label: "Ladakh · vue d’ensemble", url: "https://www.incredibleindia.gov.in/en/ladakh", external: true },
                { label: "Leh, histoire et premiers repères", url: "https://www.incredibleindia.gov.in/en/ladakh/leh", external: true },
                { label: "Diskit et la vallée de Nubra", url: "https://www.incredibleindia.gov.in/en/ladakh/leh/diskit-monastery", external: true },
                { label: "Shanti Stupa, au-dessus de Leh", url: "https://www.incredibleindia.gov.in/en/ladakh/leh/shanti-stupa", external: true },
                { label: "Kargil, une autre vallée du Ladakh", url: "https://www.incredibleindia.gov.in/en/ladakh/kargil", external: true },
                { label: "Quand partir en Inde ?", url: "/quand-partir-inde", external: false },
                { label: "Conseils pratiques pour votre voyage", url: "/conseils-pratiques", external: false }
              ]).map((linkItem: any, idx: number) => (
                <a 
                  key={idx} 
                  href={linkItem.url} 
                  target={linkItem.external ? "_blank" : undefined} 
                  rel={linkItem.external ? "noopener noreferrer" : undefined}
                  style={getStyleObj(reperesTheme?.link)}
                >
                  {linkItem.label}
                </a>
              ))}
            </nav>
          </div>
        </section>
        <section className={"page-cta section"} style={getStyleObj(ctaTheme?.section)}>
          <p className={"eyebrow"} style={getStyleObj(ctaTheme?.eyebrow)}>
            {ctaData?.eyebrow || "LA SUITE S’ÉCRIT AVEC VOUS"}
          </p>
          <h2 style={getStyleObj(ctaTheme?.title)}>
            {ctaData?.title || "Et si nous en parlions ?"}
          </h2>
          <p style={getStyleObj(ctaTheme?.desc)}>
            {ctaData?.desc || "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent."}
          </p>
          <a
            className={"button gold"}
            href={ctaData?.buttonLink || "/creer-mon-voyage?envie=Himalaya%20%26%20Ladakh"}
            style={getStyleObj(ctaTheme?.button)}
          >
            {ctaData?.buttonText || "Créons votre voyage"}
          </a>
        </section>
        <section className={"why-indeora section"} aria-label={"Pourquoi voyager avec Indeora"} style={getStyleObj(whyTheme?.section)}>
          <div className={"why-heading"} style={getStyleObj(whyTheme?.heading)}>
            <div>
              <p className={"eyebrow"} style={getStyleObj(whyTheme?.eyebrow)}>
                {whyData?.eyebrow || "L’ATTENTION INDEORA"}
              </p>
              <h2 style={getStyleObj(whyTheme?.title)}>
                {whyData?.title_start || "Pourquoi voyager "}
                <em style={getStyleObj(whyTheme?.titleEm)}>
                  {whyData?.title_em || "avec Indeora ?"}
                </em>
              </h2>
            </div>
            <a className={"text-link"} href={whyData?.linkUrl || "/a-propos"} style={getStyleObj(whyTheme?.link)}>
              {whyData?.linkText || "Rencontrer notre équipe →"}
            </a>
          </div>
          <div className={"why-grid"} style={getStyleObj(whyTheme?.grid)}>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className={"why-illustration why-illustration-1"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box1_title || "Experts locaux"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box1_desc || "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className={"why-illustration why-illustration-2"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box2_title || "Voyages sur mesure"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box2_desc || "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className={"why-illustration why-illustration-3"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box3_title || "Guides privés"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box3_desc || "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className={"why-illustration why-illustration-4"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box4_title || "Assistance voyage 24h/24 et 7j/7"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box4_desc || "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."}
              </p>
            </article>
          </div>
        </section>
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
          <p>
            {"© 2026 Indeora Voyages. Tous droits réservés."}
          </p>
          <nav aria-label={"Informations légales"}>
            <a href={"/mentions-legales-cgu"}>
              {"Mentions légales"}
            </a>
            <a href={"/conditions-de-voyage"}>
              {"Conditions de voyage"}
            </a>
            <a href={"/cookies"}>
              {"Cookies"}
            </a>
          </nav>
        </div>
        <details className={"footer-credits"}>
          <summary>
            {"Crédits photographiques"}
          </summary>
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
