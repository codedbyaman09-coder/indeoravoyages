import type { Metadata } from "next";

import PageBehaviour from "../../_components/PageBehaviour";

export const metadata: Metadata = {
  title: "Circuit Rajasthan 15 jours : palais et villages | Indeora",
  description:
    "Découvrez un itinéraire de 15 jours au Rajasthan : Delhi, Mandawa, Bikaner, Jodhpur, Udaipur, Jaipur et Agra. Programme détaillé et conseils de voyage.",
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

const DEFAULT_PROGRAMME = {
  eyebrow: "VOTRE VOYAGE, JOUR APRÈS JOUR",
  title: "Le programme, jour par jour.",
  ctaText: "PERSONNALISER CE PARCOURS",
  ctaLink: "/creer-mon-voyage",
  days: [
    { dayNumber: "01", title: "Arrivée à Delhi", desc: "Accueil à l’aéroport, transfert et installation. Une première promenade peut être prévue selon l’heure d’arrivée.", night: "Nuit : Delhi" },
    { dayNumber: "02", title: "Les visages de Delhi", desc: "Découvrez Old Delhi et les grands monuments de la capitale, avec des pauses pour prendre vos premiers repères.", night: "Nuit : Delhi" },
    { dayNumber: "03", title: "Delhi  Mandawa", desc: "Route vers le Shekhawati et découverte des anciennes demeures marchandes de Mandawa, de leurs fresques et de leurs cours.", night: "Nuit : Mandawa" },
    { dayNumber: "04", title: "Mandawa  Bikaner", desc: "Rejoignez Bikaner. Une première découverte de la vieille ville laisse place à la vie locale et aux marchés.", night: "Nuit : Bikaner" },
    { dayNumber: "05", title: "Bikaner et ses environs", desc: "Visite du fort Junagarh puis découverte des paysages et villages des environs. Une soirée dans le désert peut être ajoutée.", night: "Nuit : Bikaner ou environs" },
    { dayNumber: "06", title: "Bikaner  Jodhpur", desc: "Route vers Jodhpur. Installation et premières impressions de la ville bleue, au rythme de votre arrivée.", night: "Nuit : Jodhpur" },
    { dayNumber: "07", title: "Jodhpur", desc: "Découvrez Mehrangarh et les ruelles de la vieille ville. Une rencontre dans les environs peut compléter la journée.", night: "Nuit : Jodhpur" },
    { dayNumber: "08", title: "Jodhpur  Ranakpur", desc: "Traversez les paysages des Aravalli et découvrez le temple jaïn de Ranakpur selon ses horaires d’accès.", night: "Nuit : Ranakpur" },
    { dayNumber: "09", title: "Ranakpur  Udaipur", desc: "Route vers Udaipur, installation puis promenade dans les rues qui bordent le lac Pichola.", night: "Nuit : Udaipur" },
    { dayNumber: "10", title: "Udaipur", desc: "City Palace, ateliers et temps libre. Une balade sur le lac peut être organisée lorsque les conditions le permettent.", night: "Nuit : Udaipur" },
    { dayNumber: "11", title: "Udaipur  Jaipur", desc: "Journée de route avec des pauses adaptées. Installation à Jaipur et soirée libre.", night: "Nuit : Jaipur" },
    { dayNumber: "12", title: "Jaipur", desc: "Fort d’Amber, palais, bazars et façade du Hawa Mahal. Découvrez un savoir-faire local selon vos envies.", night: "Nuit : Jaipur" },
    { dayNumber: "13", title: "Jaipur  Agra", desc: "Route vers Agra. Une visite de Fatehpur Sikri peut être intégrée selon le rythme choisi.", night: "Nuit : Agra" },
    { dayNumber: "14", title: "Le Taj Mahal  Delhi", desc: "Découvrez le Taj Mahal, hors vendredi, puis retour vers Delhi. Dernière soirée dans la capitale.", night: "Nuit : Delhi" },
    { dayNumber: "15", title: "Départ de Delhi", desc: "Transfert vers l’aéroport en fonction de vos horaires.", night: "Fin du voyage" }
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
      title: "Le Rajasthan, à hauteur de village",
      desc: "Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.",
      image: "/jaipur-opt-960.webp",
      link: "/rajasthan-rural",
      linkText: "Découvrir le parcours →"
    },
    {
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "Le Taj Mahal & les tigres.",
      desc: "Neuf jours entre patrimoine moghol, jungle et villages du Rajasthan.",
      image: "/taj-opt-960.webp",
      link: "/triangle-or-tigres",
      linkText: "Découvrir le parcours →"
    },
    {
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "Les parfums du Sud.",
      desc: "Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape.",
      image: "/south-reference-opt-942.webp",
      link: "/parfums-du-sud",
      linkText: "Découvrir le parcours →"
    }
  ]
};

const DEFAULT_CTA = {
  eyebrow: "IMAGINONS LA SUITE ENSEMBLE",
  title: "Ce voyage peut devenir le vôtre.",
  desc: "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
  buttonText: "PARLONS DE VOTRE VOYAGE",
  buttonLink: "/creer-mon-voyage"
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

export default function Page({ heroData, postageData, factsData, chaptersData, highlightsData, filVoyageData, rythmeData, adviceData, programmeData, organisationData, logisticsData, faqData, relatedJourneysData, ctaData, whyIndeoraData }: { heroData?: any; postageData?: any; factsData?: any; chaptersData?: any; highlightsData?: any; filVoyageData?: any; rythmeData?: any; adviceData?: any; programmeData?: any; organisationData?: any; logisticsData?: any; faqData?: any; relatedJourneysData?: any; ctaData?: any; whyIndeoraData?: any }) {
  const heroImage = heroData?.bgImage || "/jaipur-opt-1600.webp";

  return (
    <>
      <link rel="stylesheet" href={"/style.css"} />
      <link rel="stylesheet" href={"/signature.css"} />
      <link rel="stylesheet" href={"/indeora-chat.css"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/rajasthan.html#page\", \"url\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/rajasthan.html\", \"name\": \"Circuit Rajasthan 15 jours : palais et villages | Indeora\", \"description\": \"Découvrez un itinéraire de 15 jours au Rajasthan : Delhi, Mandawa, Bikaner, Jodhpur, Udaipur, Jaipur et Agra. Programme détaillé et conseils de voyage.\", \"inLanguage\": \"fr\", \"isPartOf\": {\"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/#website\"}, \"keywords\": \"Indeora Voyages, voyage en Inde, Circuit Rajasthan 15 jours : palais et villages, circuit Rajasthan, voyage Rajasthan, Jaipur, Udaipur\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"De palais en villages.\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/rajasthan.html\"}]}]}" }} />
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
        <section className={"page-hero"}>
          <nav className={"hero-breadcrumbs"} aria-label={"Fil d’Ariane"}>
            <a href={"/"}>
              {"Accueil"}
            </a>
            <span>
              {"/"}
            </span>
            <span>
              {"De palais en villages."}
            </span>
          </nav>
          <img
            src={heroData?.image || heroImage}
            alt={heroData?.imageAlt || "Le Hawa Mahal à Jaipur, au Rajasthan"}
            width={"4032"}
            height={"3024"}
            decoding={"async"}
            fetchPriority={"high"}
            srcSet={`${heroData?.image || heroImage} 1600w`}
            sizes={"100vw"}
            style={{ objectFit: 'cover', height: '100%', width: '100%', position: 'absolute', top: 0, left: 0, zIndex: -1 }}
          />
          <div>
            <p className={"eyebrow"}>
              {heroData?.eyebrow || "RAJASTHAN · CULTURE & RENCONTRES"}
            </p>
            <h1>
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
                <>
                  {"De palais"}
                  <br />
                  <em>
                    {"en villages."}
                  </em>
                </>
              )}
            </h1>
            <p>
              {heroData?.desc || "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes."}
            </p>
          </div>
        </section>
        <section className={"postage-strip"} aria-label={"Notre signature"}>
          <div className={"postage-copy"}>
            <p className={"eyebrow"}>
              {postageData?.eyebrow || "VOYAGER AUTREMENT"}
            </p>
            <h2>
              {postageData?.title || "L’Inde commence là où les itinéraires s’arrêtent."}
            </h2>
            <p>
              {postageData?.desc || "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."}
            </p>
          </div>
          <div className={"postage-seal original-indeora-stamp"} aria-hidden={"true"}>
          </div>
        </section>
        <section className={"journey-facts"}>
          <div>
            <span>
              <svg className={"mobile-ui-icon"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"}>
                </rect>
                <path d={"M7 3v4m10-4v4M3 10h18"}>
                </path>
              </svg>
              {factsData?.dureeLabel || "DURÉE SUGGÉRÉE"}
            </span>
            <strong>
              {factsData?.dureeValue || "15 jours / 14 nuits"}
            </strong>
          </div>
          <div>
            <span>
              <svg className={"mobile-ui-icon"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path d={"M3 17l5-10 5 10 5-10 3 4M3 21h18"}>
                </path>
              </svg>
              {factsData?.faconLabel || "LA FAÇON DE VOYAGER"}
            </span>
            <strong>
              {factsData?.faconValue || "Privé · Sur mesure"}
            </strong>
          </div>
          <div>
            <span>
              <svg className={"mobile-ui-icon"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <circle cx={"9"} cy={"8"} r={"3"}>
                </circle>
                <path d={"M3 21v-3a6 6 0 0112 0v3m2-15a3 3 0 010 6m1 3a5 5 0 013 5"}>
                </path>
              </svg>
              {factsData?.equipeLabel || "VOTRE ÉQUIPE"}
            </span>
            <strong>
              {factsData?.equipeValue || "Accompagnement francophone"}
            </strong>
          </div>
        </section>
        <nav className={"journey-chapters"} aria-label={"Dans ce voyage"}>
          {chaptersData && Array.isArray(chaptersData.links) && chaptersData.links.length > 0 ? (
            chaptersData.links.map((link: { label: string; url: string }, idx: number) => (
              <a key={idx} href={link.url}>
                {link.label}
              </a>
            ))
          ) : (
            <>
              <a href={"#moments"}>
                {chaptersData?.link1 || "L’essentiel"}
              </a>
              <a href={"#programme"}>
                {chaptersData?.link2 || "Le parcours détaillé"}
              </a>
              <a href={"#organisation"}>
                {chaptersData?.link3 || "Votre confort"}
              </a>
              <a href={"#autres-voyages"}>
                {chaptersData?.link4 || "D’autres idées de voyage"}
              </a>
              <a href={"/creer-mon-voyage?envie=rajasthan"}>
                {chaptersData?.link5 || "Personnaliser ce voyage"}
              </a>
            </>
          )}
        </nav>
        <section className={"journey-highlights"} id={"moments"}>
          <div>
            <p className={"eyebrow"}>
              {highlightsData?.eyebrow || "LES MOMENTS DU VOYAGE"}
            </p>
            <h2>
              {highlightsData?.title ? (
                highlightsData.title.includes('\n') ? (
                  highlightsData.title.split('\n').map((part: string, idx: number) => (
                    <span key={idx}>
                      {idx === 0 ? part : <em>{part}</em>}
                      {idx < highlightsData.title.split('\n').length - 1 && ' '}
                    </span>
                  ))
                ) : (
                  highlightsData.title
                )
              ) : (
                <>
                  {"Ce qui donne "}
                  <em>
                    {"son caractère au parcours."}
                  </em>
                </>
              )}
            </h2>
          </div>
          <ol>
            <li>
              <span>
                {highlightsData?.item1Number || "01"}
              </span>
              <h3>
                {highlightsData?.item1Text || "Les havelis du Shekhawati"}
              </h3>
            </li>
            <li>
              <span>
                {highlightsData?.item2Number || "02"}
              </span>
              <h3>
                {highlightsData?.item2Text || "Les lacs et les ruelles d’Udaipur"}
              </h3>
            </li>
            <li>
              <span>
                {highlightsData?.item3Number || "03"}
              </span>
              <h3>
                {highlightsData?.item3Text || "L’architecture de Jaipur et le Taj Mahal"}
              </h3>
            </li>
          </ol>
        </section>
        <section className={"page-text section"}>
          <h2>
            {filVoyageData?.title || "Le fil du voyage."}
          </h2>
          <div>
            <p className={"route-text"}>
              {filVoyageData?.route || "Delhi · Mandawa · Bikaner · Bikaner ou environs · Jodhpur · Ranakpur · Udaipur · Jaipur · Agra"}
            </p>
            <p>
              {filVoyageData?.desc || "Le programme ci-dessous est une proposition à personnaliser. Les horaires, les prestations et les visites seront précisés avant confirmation."}
            </p>
          </div>
        </section>
        <section className={"page-text section"}>
          <div>
            <p className={"eyebrow"}>
              {rythmeData?.eyebrow || "LE RYTHME DE CE PARCOURS"}
            </p>
            <h2>
              {rythmeData?.title || "Les palais, les villes et les villages"}
            </h2>
          </div>
          <div>
            <p>
              {rythmeData?.desc1 || "Privilégier les visites aux heures les plus agréables et équilibrer les étapes culturelles avec des pauses. Le Rajasthan se découvre aussi entre deux monuments."}
            </p>
            <p>
              {rythmeData?.desc2 || "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."}
            </p>
          </div>
        </section>
        <aside className={"journey-reading"} aria-label={"Préparer ce parcours"}>
          <span className={"eyebrow"}>
            {adviceData?.eyebrow || "POUR PRÉPARER CE PARCOURS"}
          </span>
          <p>
            {adviceData?.desc || "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition."}
          </p>
          <nav aria-label={"Conseils pour ce voyage"}>
            <a href={adviceData?.link1Url || "/quand-partir-inde"}>
              {adviceData?.link1Text || "Choisir la saison"}
            </a>
            <a href={adviceData?.link2Url || "/voyage-chauffeur"}>
              {adviceData?.link2Text || "Comprendre l’accompagnement"}
            </a>
            <a href={adviceData?.link3Url || "/conseils-pratiques"}>
              {adviceData?.link3Text || "Préparer le départ"}
            </a>
          </nav>
        </aside>
        {(() => {
          const prog = {
            eyebrow: programmeData?.eyebrow || DEFAULT_PROGRAMME.eyebrow,
            title: programmeData?.title || DEFAULT_PROGRAMME.title,
            ctaText: programmeData?.ctaText || DEFAULT_PROGRAMME.ctaText,
            ctaLink: programmeData?.ctaLink || DEFAULT_PROGRAMME.ctaLink,
            days: (programmeData?.days && programmeData.days.length > 0) ? programmeData.days : DEFAULT_PROGRAMME.days
          };

          return (
            <section className={"day-programme section"} id={"programme"}>
              <div>
                <p className={"eyebrow"}>
                  {prog.eyebrow}
                </p>
                <h2>
                  {prog.title}
                </h2>
                <a className={"text-link"} href={prog.ctaLink}>
                  {prog.ctaText}
                </a>
                <nav className={"route-index"} aria-label={"Les étapes du parcours"}>
                  {prog.days.map((item: any, idx: number) => {
                    const num = item.dayNumber || (idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`);
                    return (
                      <a key={`idx-${idx}`} href={`#etape-${idx + 1}`}>
                        <span>
                          {num}
                        </span>
                        {item.title}
                      </a>
                    );
                  })}
                </nav>
              </div>
              <div>
                {prog.days.map((item: any, idx: number) => {
                  const num = item.dayNumber || (idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`);
                  return (
                    <details key={`etape-${idx + 1}`} open={idx === 0} id={`etape-${idx + 1}`}>
                      <summary>
                        <span>
                          {num}
                        </span>
                        <h3>
                          {item.title}
                        </h3>
                        <b>
                          {"+"}
                        </b>
                      </summary>
                      <div className={"day-copy"}>
                        <p>
                          {item.desc}
                        </p>
                        {item.night && (
                          <small>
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
        <section className={"page-text section"}>
          <h2>
            {organisationData?.title || "Hébergements, visites et organisation."}
          </h2>
          <div>
            <p>
              {organisationData?.desc1 || "Hôtels de caractère, véhicule privé, guides et activités : nous composons la formule selon vos goûts et votre budget. Les repas, les entrées et les prestations incluses seront détaillés dans le devis."}
            </p>
            <p>
              {organisationData?.desc2 || "Les journées peuvent être allégées, prolongées ou réorganisées. Nous tenons compte des contraintes de visite et des temps de trajet avant de finaliser le parcours."}
            </p>
          </div>
        </section>
        <section className={"journey-logistics"} id={"organisation"}>
          <article>
            <p className={"eyebrow"}>
              {logisticsData?.card1Eyebrow || "HÉBERGEMENTS"}
            </p>
            <h3>
              {logisticsData?.card1Title || "Des adresses à votre image."}
            </h3>
            <p>
              {logisticsData?.card1Desc || "Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation."}
            </p>
          </article>
          <article>
            <p className={"eyebrow"}>
              {logisticsData?.card2Eyebrow || "ACCOMPAGNEMENT"}
            </p>
            <h3>
              {logisticsData?.card2Title || "La bonne présence."}
            </h3>
            <p>
              {logisticsData?.card2Desc || "Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis."}
            </p>
          </article>
          <article>
            <p className={"eyebrow"}>
              {logisticsData?.card3Eyebrow || "BUDGET & PRESTATIONS"}
            </p>
            <h3>
              {logisticsData?.card3Title || "Une proposition détaillée."}
            </h3>
            <p>
              {logisticsData?.card3Desc || "Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation."}
            </p>
          </article>
        </section>
        {(() => {
          const faq = {
            eyebrow: faqData?.eyebrow || DEFAULT_FAQ.eyebrow,
            title: faqData?.title || DEFAULT_FAQ.title,
            bottomLinkText: faqData?.bottomLinkText || DEFAULT_FAQ.bottomLinkText,
            bottomLinkUrl: faqData?.bottomLinkUrl || DEFAULT_FAQ.bottomLinkUrl,
            items: (faqData?.items && faqData.items.length > 0) ? faqData.items : DEFAULT_FAQ.items
          };

          return (
            <section className={"journey-questions section"}>
              <p className={"eyebrow"}>
                {faq.eyebrow}
              </p>
              <h2>
                {faq.title}
              </h2>
              {faq.items.map((item: any, idx: number) => (
                <details key={idx}>
                  <summary>
                    {item.question}
                  </summary>
                  <p>
                    {item.answer}
                  </p>
                </details>
              ))}
              <p>
                <a className={"text-link"} href={faq.bottomLinkUrl}>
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
            allLinkText: relatedJourneysData?.allLinkText || DEFAULT_RELATED_JOURNEYS.allLinkText,
            allLinkUrl: relatedJourneysData?.allLinkUrl || DEFAULT_RELATED_JOURNEYS.allLinkUrl,
            journeys: (relatedJourneysData?.journeys && relatedJourneysData.journeys.length > 0) ? relatedJourneysData.journeys : DEFAULT_RELATED_JOURNEYS.journeys
          };

          return (
            <section className={"related-journeys section"} id={"autres-voyages"}>
              <div className={"section-heading"}>
                <div>
                  <p className={"eyebrow"}>
                    {rel.eyebrow}
                  </p>
                  <h2>
                    {rel.title}
                  </h2>
                </div>
                <a className={"text-link"} href={rel.allLinkUrl}>
                  {rel.allLinkText}
                </a>
              </div>
              <div className={"related-grid"}>
                {rel.journeys.map((item: any, idx: number) => (
                  <a key={idx} className={"related-voyage"} href={item.link}>
                    <img src={item.image} alt={item.title} loading={"lazy"} width={"960"} height={"600"} decoding={"async"} />
                    <div>
                      <p className={"eyebrow"}>
                        {item.eyebrow}
                      </p>
                      <h3>
                        {item.title}
                      </h3>
                      <p>
                        {item.desc}
                      </p>
                      <span className={"text-link"}>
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
            <section className={"page-cta section"}>
              <p className={"eyebrow"}>
                {cta.eyebrow}
              </p>
              <h2>
                {cta.title}
              </h2>
              <p>
                {cta.desc}
              </p>
              <a className={"button gold"} href={cta.buttonLink}>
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
            features: (whyIndeoraData?.features && whyIndeoraData.features.length > 0) ? whyIndeoraData.features : DEFAULT_WHY_INDEORA.features
          };

          return (
            <section className={"why-indeora section"} aria-label={"Pourquoi voyager avec Indeora"}>
              <div className={"why-heading"}>
                <div>
                  <p className={"eyebrow"}>
                    {why.eyebrow}
                  </p>
                  <h2>
                    {why.title}
                    <em>
                      {why.titleHighlight}
                    </em>
                  </h2>
                </div>
                <a className={"text-link"} href={why.linkUrl}>
                  {why.linkText}
                </a>
              </div>
              <div className={"why-grid"}>
                {why.features.map((feature: any, idx: number) => (
                  <article key={idx}>
                    <span
                      className={`why-illustration ${feature.illustrationClass || `why-illustration-${(idx % 4) + 1}`}`}
                      style={feature.icon ? { backgroundImage: `url(${feature.icon})` } : undefined}
                      aria-hidden={"true"}
                    >
                    </span>
                    <h3>
                      {feature.title}
                    </h3>
                    <p>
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
