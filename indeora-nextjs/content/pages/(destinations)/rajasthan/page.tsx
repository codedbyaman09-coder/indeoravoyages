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

export default function Page() {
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
          <img src={"/jaipur-opt-1600.webp"} alt={"Le Hawa Mahal à Jaipur, au Rajasthan"} width={"4032"} height={"3024"} decoding={"async"} fetchPriority={"high"} srcSet={"/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"} sizes={"100vw"} />
          <div>
            <p className={"eyebrow"}>
              {"RAJASTHAN · CULTURE & RENCONTRES"}
            </p>
            <h1>
              {"De palais"}
              <br />
              <em>
                {"en villages."}
              </em>
            </h1>
            <p>
              {"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes."}
            </p>
          </div>
        </section>
        <section className={"postage-strip"} aria-label={"Notre signature"}>
          <div className={"postage-copy"}>
            <p className={"eyebrow"}>
              {"VOYAGER AUTREMENT"}
            </p>
            <h2>
              {"L’Inde commence là où les itinéraires s’arrêtent."}
            </h2>
            <p>
              {"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."}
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
              {"DURÉE SUGGÉRÉE"}
            </span>
            <strong>
              {"15 jours / 14 nuits"}
            </strong>
          </div>
          <div>
            <span>
              <svg className={"mobile-ui-icon"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path d={"M3 17l5-10 5 10 5-10 3 4M3 21h18"}>
                </path>
              </svg>
              {"LA FAÇON DE VOYAGER"}
            </span>
            <strong>
              {"Privé · Sur mesure"}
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
              {"VOTRE ÉQUIPE"}
            </span>
            <strong>
              {"Accompagnement francophone"}
            </strong>
          </div>
        </section>
        <nav className={"journey-chapters"} aria-label={"Dans ce voyage"}>
          <a href={"#moments"}>
            {"L’essentiel"}
          </a>
          <a href={"#programme"}>
            {"Le parcours détaillé"}
          </a>
          <a href={"#organisation"}>
            {"Votre confort"}
          </a>
          <a href={"#autres-voyages"}>
            {"D’autres idées de voyage"}
          </a>
          <a href={"/creer-mon-voyage?envie=rajasthan"}>
            {"Personnaliser ce voyage"}
          </a>
        </nav>
        <section className={"journey-highlights"} id={"moments"}>
          <div>
            <p className={"eyebrow"}>
              {"LES MOMENTS DU VOYAGE"}
            </p>
            <h2>
              {"Ce qui donne "}
              <em>
                {"son caractère au parcours."}
              </em>
            </h2>
          </div>
          <ol>
            <li>
              <span>
                {"01"}
              </span>
              <h3>
                {"Les havelis du Shekhawati"}
              </h3>
            </li>
            <li>
              <span>
                {"02"}
              </span>
              <h3>
                {"Les lacs et les ruelles d’Udaipur"}
              </h3>
            </li>
            <li>
              <span>
                {"03"}
              </span>
              <h3>
                {"L’architecture de Jaipur et le Taj Mahal"}
              </h3>
            </li>
          </ol>
        </section>
        <section className={"page-text section"}>
          <h2>
            {"Le fil du voyage."}
          </h2>
          <div>
            <p className={"route-text"}>
              {"Delhi · Mandawa · Bikaner · Bikaner ou environs · Jodhpur · Ranakpur · Udaipur · Jaipur · Agra"}
            </p>
            <p>
              {"Le programme ci-dessous est une proposition à personnaliser. Les horaires, les prestations et les visites seront précisés avant confirmation."}
            </p>
          </div>
        </section>
        <section className={"page-text section"}>
          <div>
            <p className={"eyebrow"}>
              {"LE RYTHME DE CE PARCOURS"}
            </p>
            <h2>
              {"Les palais, les villes et les villages"}
            </h2>
          </div>
          <div>
            <p>
              {"Privilégier les visites aux heures les plus agréables et équilibrer les étapes culturelles avec des pauses. Le Rajasthan se découvre aussi entre deux monuments."}
            </p>
            <p>
              {"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."}
            </p>
          </div>
        </section>
        <aside className={"journey-reading"} aria-label={"Préparer ce parcours"}>
          <span className={"eyebrow"}>
            {"POUR PRÉPARER CE PARCOURS"}
          </span>
          <p>
            {"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition."}
          </p>
          <nav aria-label={"Conseils pour ce voyage"}>
            <a href={"/quand-partir-inde"}>
              {"Choisir la saison"}
            </a>
            <a href={"/voyage-chauffeur"}>
              {"Comprendre l’accompagnement"}
            </a>
            <a href={"/conseils-pratiques"}>
              {"Préparer le départ"}
            </a>
          </nav>
        </aside>
        <section className={"day-programme section"} id={"programme"}>
          <div>
            <p className={"eyebrow"}>
              {"VOTRE VOYAGE, JOUR APRÈS JOUR"}
            </p>
            <h2>
              {"Le programme, jour par jour."}
            </h2>
            <a className={"text-link"} href={"/creer-mon-voyage"}>
              {"PERSONNALISER CE PARCOURS"}
            </a>
            <nav className={"route-index"} aria-label={"Les étapes du parcours"}>
              <a href={"#etape-1"}>
                <span>
                  {"01"}
                </span>
                {"Arrivée à Delhi"}
              </a>
              <a href={"#etape-2"}>
                <span>
                  {"02"}
                </span>
                {"Les visages de Delhi"}
              </a>
              <a href={"#etape-3"}>
                <span>
                  {"03"}
                </span>
                {"Delhi  Mandawa"}
              </a>
              <a href={"#etape-4"}>
                <span>
                  {"04"}
                </span>
                {"Mandawa  Bikaner"}
              </a>
              <a href={"#etape-5"}>
                <span>
                  {"05"}
                </span>
                {"Bikaner et ses environs"}
              </a>
              <a href={"#etape-6"}>
                <span>
                  {"06"}
                </span>
                {"Bikaner  Jodhpur"}
              </a>
              <a href={"#etape-7"}>
                <span>
                  {"07"}
                </span>
                {"Jodhpur"}
              </a>
              <a href={"#etape-8"}>
                <span>
                  {"08"}
                </span>
                {"Jodhpur  Ranakpur"}
              </a>
              <a href={"#etape-9"}>
                <span>
                  {"09"}
                </span>
                {"Ranakpur  Udaipur"}
              </a>
              <a href={"#etape-10"}>
                <span>
                  {"10"}
                </span>
                {"Udaipur"}
              </a>
              <a href={"#etape-11"}>
                <span>
                  {"11"}
                </span>
                {"Udaipur  Jaipur"}
              </a>
              <a href={"#etape-12"}>
                <span>
                  {"12"}
                </span>
                {"Jaipur"}
              </a>
              <a href={"#etape-13"}>
                <span>
                  {"13"}
                </span>
                {"Jaipur  Agra"}
              </a>
              <a href={"#etape-14"}>
                <span>
                  {"14"}
                </span>
                {"Le Taj Mahal  Delhi"}
              </a>
              <a href={"#etape-15"}>
                <span>
                  {"15"}
                </span>
                {"Départ de Delhi"}
              </a>
            </nav>
          </div>
          <div>
            <details open={true} id={"etape-1"}>
              <summary>
                <span>
                  {"01"}
                </span>
                <h3>
                  {"Arrivée à Delhi"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Accueil à l’aéroport, transfert et installation. Une première promenade peut être prévue selon l’heure d’arrivée."}
                </p>
                <small>
                  {"Nuit : Delhi"}
                </small>
              </div>
            </details>
            <details id={"etape-2"}>
              <summary>
                <span>
                  {"02"}
                </span>
                <h3>
                  {"Les visages de Delhi"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Découvrez Old Delhi et les grands monuments de la capitale, avec des pauses pour prendre vos premiers repères."}
                </p>
                <small>
                  {"Nuit : Delhi"}
                </small>
              </div>
            </details>
            <details id={"etape-3"}>
              <summary>
                <span>
                  {"03"}
                </span>
                <h3>
                  {"Delhi  Mandawa"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Route vers le Shekhawati et découverte des anciennes demeures marchandes de Mandawa, de leurs fresques et de leurs cours."}
                </p>
                <small>
                  {"Nuit : Mandawa"}
                </small>
              </div>
            </details>
            <details id={"etape-4"}>
              <summary>
                <span>
                  {"04"}
                </span>
                <h3>
                  {"Mandawa  Bikaner"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Rejoignez Bikaner. Une première découverte de la vieille ville laisse place à la vie locale et aux marchés."}
                </p>
                <small>
                  {"Nuit : Bikaner"}
                </small>
              </div>
            </details>
            <details id={"etape-5"}>
              <summary>
                <span>
                  {"05"}
                </span>
                <h3>
                  {"Bikaner et ses environs"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Visite du fort Junagarh puis découverte des paysages et villages des environs. Une soirée dans le désert peut être ajoutée."}
                </p>
                <small>
                  {"Nuit : Bikaner ou environs"}
                </small>
              </div>
            </details>
            <details id={"etape-6"}>
              <summary>
                <span>
                  {"06"}
                </span>
                <h3>
                  {"Bikaner  Jodhpur"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Route vers Jodhpur. Installation et premières impressions de la ville bleue, au rythme de votre arrivée."}
                </p>
                <small>
                  {"Nuit : Jodhpur"}
                </small>
              </div>
            </details>
            <details id={"etape-7"}>
              <summary>
                <span>
                  {"07"}
                </span>
                <h3>
                  {"Jodhpur"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Découvrez Mehrangarh et les ruelles de la vieille ville. Une rencontre dans les environs peut compléter la journée."}
                </p>
                <small>
                  {"Nuit : Jodhpur"}
                </small>
              </div>
            </details>
            <details id={"etape-8"}>
              <summary>
                <span>
                  {"08"}
                </span>
                <h3>
                  {"Jodhpur  Ranakpur"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Traversez les paysages des Aravalli et découvrez le temple jaïn de Ranakpur selon ses horaires d’accès."}
                </p>
                <small>
                  {"Nuit : Ranakpur"}
                </small>
              </div>
            </details>
            <details id={"etape-9"}>
              <summary>
                <span>
                  {"09"}
                </span>
                <h3>
                  {"Ranakpur  Udaipur"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Route vers Udaipur, installation puis promenade dans les rues qui bordent le lac Pichola."}
                </p>
                <small>
                  {"Nuit : Udaipur"}
                </small>
              </div>
            </details>
            <details id={"etape-10"}>
              <summary>
                <span>
                  {"10"}
                </span>
                <h3>
                  {"Udaipur"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"City Palace, ateliers et temps libre. Une balade sur le lac peut être organisée lorsque les conditions le permettent."}
                </p>
                <small>
                  {"Nuit : Udaipur"}
                </small>
              </div>
            </details>
            <details id={"etape-11"}>
              <summary>
                <span>
                  {"11"}
                </span>
                <h3>
                  {"Udaipur  Jaipur"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Journée de route avec des pauses adaptées. Installation à Jaipur et soirée libre."}
                </p>
                <small>
                  {"Nuit : Jaipur"}
                </small>
              </div>
            </details>
            <details id={"etape-12"}>
              <summary>
                <span>
                  {"12"}
                </span>
                <h3>
                  {"Jaipur"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Fort d’Amber, palais, bazars et façade du Hawa Mahal. Découvrez un savoir-faire local selon vos envies."}
                </p>
                <small>
                  {"Nuit : Jaipur"}
                </small>
              </div>
            </details>
            <details id={"etape-13"}>
              <summary>
                <span>
                  {"13"}
                </span>
                <h3>
                  {"Jaipur  Agra"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Route vers Agra. Une visite de Fatehpur Sikri peut être intégrée selon le rythme choisi."}
                </p>
                <small>
                  {"Nuit : Agra"}
                </small>
              </div>
            </details>
            <details id={"etape-14"}>
              <summary>
                <span>
                  {"14"}
                </span>
                <h3>
                  {"Le Taj Mahal  Delhi"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Découvrez le Taj Mahal, hors vendredi, puis retour vers Delhi. Dernière soirée dans la capitale."}
                </p>
                <small>
                  {"Nuit : Delhi"}
                </small>
              </div>
            </details>
            <details id={"etape-15"}>
              <summary>
                <span>
                  {"15"}
                </span>
                <h3>
                  {"Départ de Delhi"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Transfert vers l’aéroport en fonction de vos horaires."}
                </p>
                <small>
                  {"Fin du voyage"}
                </small>
              </div>
            </details>
          </div>
        </section>
        <section className={"page-text section"}>
          <h2>
            {"Hébergements, visites et organisation."}
          </h2>
          <div>
            <p>
              {"Hôtels de caractère, véhicule privé, guides et activités : nous composons la formule selon vos goûts et votre budget. Les repas, les entrées et les prestations incluses seront détaillés dans le devis."}
            </p>
            <p>
              {"Les journées peuvent être allégées, prolongées ou réorganisées. Nous tenons compte des contraintes de visite et des temps de trajet avant de finaliser le parcours."}
            </p>
          </div>
        </section>
        <section className={"journey-logistics"} id={"organisation"}>
          <article>
            <p className={"eyebrow"}>
              {"HÉBERGEMENTS"}
            </p>
            <h3>
              {"Des adresses à votre image."}
            </h3>
            <p>
              {"Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation."}
            </p>
          </article>
          <article>
            <p className={"eyebrow"}>
              {"ACCOMPAGNEMENT"}
            </p>
            <h3>
              {"La bonne présence."}
            </h3>
            <p>
              {"Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis."}
            </p>
          </article>
          <article>
            <p className={"eyebrow"}>
              {"BUDGET & PRESTATIONS"}
            </p>
            <h3>
              {"Une proposition détaillée."}
            </h3>
            <p>
              {"Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation."}
            </p>
          </article>
        </section>
        <section className={"journey-questions section"}>
          <p className={"eyebrow"}>
            {"AVANT DE CHOISIR"}
          </p>
          <h2>
            {"Questions pour préparer ce voyage."}
          </h2>
          <details>
            <summary>
              {"Peut-on modifier les étapes et la durée ?"}
            </summary>
            <p>
              {"Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours."}
            </p>
          </details>
          <details>
            <summary>
              {"Comment choisir nos hébergements ?"}
            </summary>
            <p>
              {"Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation."}
            </p>
          </details>
          <details>
            <summary>
              {"Comment connaître le prix et les prestations ?"}
            </summary>
            <p>
              {"Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément."}
            </p>
          </details>
          <p>
            <a className={"text-link"} href={"/faq"}>
              {"Toutes les questions fréquentes →"}
            </a>
          </p>
        </section>
        <section className={"related-journeys section"} id={"autres-voyages"}>
          <div className={"section-heading"}>
            <div>
              <p className={"eyebrow"}>
                {"PROLONGER L’INSPIRATION"}
              </p>
              <h2>
                {"D’autres itinéraires à découvrir."}
              </h2>
            </div>
            <a className={"text-link"} href={"/voyages"}>
              {"Toute notre collection →"}
            </a>
          </div>
          <div className={"related-grid"}>
            <a className={"related-voyage"} href={"/rajasthan-rural"}>
              <img src={"/jaipur-opt-960.webp"} alt={"Le Rajasthan, à hauteur de village"} loading={"lazy"} width={"4032"} height={"3024"} srcSet={"/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"} sizes={"(max-width: 700px) calc(100vw - 44px), 50vw"} decoding={"async"} />
              <div>
                <p className={"eyebrow"}>
                  {"UNE AUTRE FAÇON DE VOYAGER"}
                </p>
                <h3>
                  {"Le Rajasthan, à hauteur de village"}
                </h3>
                <p>
                  {"Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan."}
                </p>
                <span className={"text-link"}>
                  {"Découvrir le parcours →"}
                </span>
              </div>
            </a>
            <a className={"related-voyage"} href={"/triangle-or-tigres"}>
              <img src={"/taj-opt-960.webp"} alt={"Le Taj Mahal et ses jardins à Agra"} loading={"lazy"} width={"4789"} height={"3172"} srcSet={"/taj-opt-480.webp 480w, /taj-opt-960.webp 960w, /taj-opt-1600.webp 1600w"} sizes={"(max-width: 700px) calc(100vw - 44px), 50vw"} decoding={"async"} />
              <div>
                <p className={"eyebrow"}>
                  {"UNE AUTRE FAÇON DE VOYAGER"}
                </p>
                <h3>
                  {"Le Taj Mahal & les tigres."}
                </h3>
                <p>
                  {"Neuf jours entre patrimoine moghol, jungle et villages du Rajasthan."}
                </p>
                <span className={"text-link"}>
                  {"Découvrir le parcours →"}
                </span>
              </div>
            </a>
            <a className={"related-voyage"} href={"/parfums-du-sud"}>
              <img src={"/south-reference-opt-942.webp"} alt={"Paysages et patrimoine de l’Inde"} loading={"lazy"} width={"942"} height={"576"} srcSet={"/south-reference-opt-480.webp 480w, /south-reference-opt-942.webp 942w"} sizes={"(max-width: 700px) calc(100vw - 44px), 50vw"} decoding={"async"} />
              <div>
                <p className={"eyebrow"}>
                  {"UNE AUTRE FAÇON DE VOYAGER"}
                </p>
                <h3>
                  {"Les parfums du Sud."}
                </h3>
                <p>
                  {"Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape."}
                </p>
                <span className={"text-link"}>
                  {"Découvrir le parcours →"}
                </span>
              </div>
            </a>
          </div>
        </section>
        <section className={"page-cta section"}>
          <p className={"eyebrow"}>
            {"IMAGINONS LA SUITE ENSEMBLE"}
          </p>
          <h2>
            {"Ce voyage peut devenir le vôtre."}
          </h2>
          <p>
            {"Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous."}
          </p>
          <a className={"button gold"} href={"/creer-mon-voyage"}>
            {"PARLONS DE VOTRE VOYAGE"}
          </a>
        </section>
        <section className={"why-indeora section"} aria-label={"Pourquoi voyager avec Indeora"}>
          <div className={"why-heading"}>
            <div>
              <p className={"eyebrow"}>
                {"L’ATTENTION INDEORA"}
              </p>
              <h2>
                {"Pourquoi voyager "}
                <em>
                  {"avec Indeora ?"}
                </em>
              </h2>
            </div>
            <a className={"text-link"} href={"/a-propos"}>
              {"Rencontrer notre équipe →"}
            </a>
          </div>
          <div className={"why-grid"}>
            <article>
              <span className={"why-illustration why-illustration-1"} aria-hidden={"true"}>
              </span>
              <h3>
                {"Experts locaux"}
              </h3>
              <p>
                {"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."}
              </p>
            </article>
            <article>
              <span className={"why-illustration why-illustration-2"} aria-hidden={"true"}>
              </span>
              <h3>
                {"Voyages sur mesure"}
              </h3>
              <p>
                {"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."}
              </p>
            </article>
            <article>
              <span className={"why-illustration why-illustration-3"} aria-hidden={"true"}>
              </span>
              <h3>
                {"Guides privés"}
              </h3>
              <p>
                {"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."}
              </p>
            </article>
            <article>
              <span className={"why-illustration why-illustration-4"} aria-hidden={"true"}>
              </span>
              <h3>
                {"Assistance voyage 24h/24 et 7j/7"}
              </h3>
              <p>
                {"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."}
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
