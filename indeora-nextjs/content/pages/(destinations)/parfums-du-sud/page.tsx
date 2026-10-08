import type { Metadata } from "next";

import PageBehaviour from "../../_components/PageBehaviour";

export const metadata: Metadata = {
  title: "Circuit Inde du Sud 12 jours : Tamil Nadu et Kerala | Indeora",
  description:
    "Un parcours de 12 jours de Chennai à Kochi : Pondichéry, pays tamoul, Madurai, Thekkady et backwaters. Étapes détaillées et voyage privé à personnaliser.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/parfums-du-sud.html#page\", \"url\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/parfums-du-sud.html\", \"name\": \"Circuit Inde du Sud 12 jours : Tamil Nadu et Kerala | Indeora\", \"description\": \"Un parcours de 12 jours de Chennai à Kochi : Pondichéry, pays tamoul, Madurai, Thekkady et backwaters. Étapes détaillées et voyage privé à personnaliser.\", \"inLanguage\": \"fr\", \"isPartOf\": {\"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/#website\"}, \"keywords\": \"Indeora Voyages, voyage en Inde, Circuit Inde du Sud 12 jours : Tamil Nadu et Kerala, circuit Inde du Sud, Tamil Nadu, Kerala\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Les parfums du Sud.\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/parfums-du-sud.html\"}]}]}" }} />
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
              {"Les parfums du Sud."}
            </span>
          </nav>
          <img src={"/south-reference-opt-942.webp"} alt={"Paysages et patrimoine de l’Inde"} width={"942"} height={"576"} decoding={"async"} fetchPriority={"high"} srcSet={"/south-reference-opt-480.webp 480w, /south-reference-opt-942.webp 942w"} sizes={"100vw"} />
          <div>
            <p className={"eyebrow"}>
              {"TAMIL NADU & KERALA · NATURE & CULTURE"}
            </p>
            <h1>
              {"Les parfums"}
              <br />
              <em>
                {"du Sud."}
              </em>
            </h1>
            <p>
              {"Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape."}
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
              {"12 jours / 11 nuits"}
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
          <a href={"/creer-mon-voyage?envie=parfums-du-sud"}>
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
                {"Les temples et les rues du Tamil Nadu"}
              </h3>
            </li>
            <li>
              <span>
                {"02"}
              </span>
              <h3>
                {"Les maisons du Chettinad"}
              </h3>
            </li>
            <li>
              <span>
                {"03"}
              </span>
              <h3>
                {"Les collines de Thekkady et les backwaters"}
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
              {"Mahabalipuram · Pondichéry · Swamimalai · Chettinad · Madurai · Thekkady · Houseboat · Kochi"}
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
              {"Le pays tamoul et les backwaters"}
            </h2>
          </div>
          <div>
            <p>
              {"Prévoir des tenues adaptées aux lieux de culte et laisser de la place à la chaleur, aux marchés et aux pauses. La navigation est organisée selon les prestations retenues."}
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
                {"Chennai  Mahabalipuram"}
              </a>
              <a href={"#etape-2"}>
                <span>
                  {"02"}
                </span>
                {"Mahabalipuram  Pondichéry"}
              </a>
              <a href={"#etape-3"}>
                <span>
                  {"03"}
                </span>
                {"Pondichéry & Auroville"}
              </a>
              <a href={"#etape-4"}>
                <span>
                  {"04"}
                </span>
                {"Pondichéry  Swamimalai"}
              </a>
              <a href={"#etape-5"}>
                <span>
                  {"05"}
                </span>
                {"Tanjore  Chettinad"}
              </a>
              <a href={"#etape-6"}>
                <span>
                  {"06"}
                </span>
                {"Chettinad  Madurai"}
              </a>
              <a href={"#etape-7"}>
                <span>
                  {"07"}
                </span>
                {"Madurai  Thekkady"}
              </a>
              <a href={"#etape-8"}>
                <span>
                  {"08"}
                </span>
                {"Thekkady"}
              </a>
              <a href={"#etape-9"}>
                <span>
                  {"09"}
                </span>
                {"Thekkady  Backwaters"}
              </a>
              <a href={"#etape-10"}>
                <span>
                  {"10"}
                </span>
                {"Backwaters  Kochi"}
              </a>
              <a href={"#etape-11"}>
                <span>
                  {"11"}
                </span>
                {"Kochi"}
              </a>
              <a href={"#etape-12"}>
                <span>
                  {"12"}
                </span>
                {"Départ de Kochi"}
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
                  {"Chennai  Mahabalipuram"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Accueil puis route vers Mahabalipuram. Installation et découverte du littoral selon votre arrivée."}
                </p>
                <small>
                  {"Nuit : Mahabalipuram"}
                </small>
              </div>
            </details>
            <details id={"etape-2"}>
              <summary>
                <span>
                  {"02"}
                </span>
                <h3>
                  {"Mahabalipuram  Pondichéry"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Découvrez les monuments sculptés puis rejoignez Pondichéry pour une première promenade."}
                </p>
                <small>
                  {"Nuit : Pondichéry"}
                </small>
              </div>
            </details>
            <details id={"etape-3"}>
              <summary>
                <span>
                  {"03"}
                </span>
                <h3>
                  {"Pondichéry & Auroville"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Promenade dans les quartiers de la ville. Une découverte d’Auroville peut être organisée selon les modalités de visite."}
                </p>
                <small>
                  {"Nuit : Pondichéry"}
                </small>
              </div>
            </details>
            <details id={"etape-4"}>
              <summary>
                <span>
                  {"04"}
                </span>
                <h3>
                  {"Pondichéry  Swamimalai"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Rejoignez la région de Kumbakonam. Découvrez Darasuram et un atelier selon les disponibilités."}
                </p>
                <small>
                  {"Nuit : Swamimalai"}
                </small>
              </div>
            </details>
            <details id={"etape-5"}>
              <summary>
                <span>
                  {"05"}
                </span>
                <h3>
                  {"Tanjore  Chettinad"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Visite à Tanjore, puis route vers le Chettinad et ses maisons de caractère."}
                </p>
                <small>
                  {"Nuit : Chettinad"}
                </small>
              </div>
            </details>
            <details id={"etape-6"}>
              <summary>
                <span>
                  {"06"}
                </span>
                <h3>
                  {"Chettinad  Madurai"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Prenez le temps d’une découverte locale avant de rejoindre Madurai."}
                </p>
                <small>
                  {"Nuit : Madurai"}
                </small>
              </div>
            </details>
            <details id={"etape-7"}>
              <summary>
                <span>
                  {"07"}
                </span>
                <h3>
                  {"Madurai  Thekkady"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Découvrez Madurai selon les conditions d’accès, puis traversez les paysages des Ghâts occidentaux."}
                </p>
                <small>
                  {"Nuit : Thekkady"}
                </small>
              </div>
            </details>
            <details id={"etape-8"}>
              <summary>
                <span>
                  {"08"}
                </span>
                <h3>
                  {"Thekkady"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Une journée pour une promenade, une découverte des épices ou une activité à choisir ensemble."}
                </p>
                <small>
                  {"Nuit : Thekkady"}
                </small>
              </div>
            </details>
            <details id={"etape-9"}>
              <summary>
                <span>
                  {"09"}
                </span>
                <h3>
                  {"Thekkady  Backwaters"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Descente vers les backwaters. Installation sur un houseboat privé, avec navigation selon les conditions locales."}
                </p>
                <small>
                  {"Nuit : Houseboat"}
                </small>
              </div>
            </details>
            <details id={"etape-10"}>
              <summary>
                <span>
                  {"10"}
                </span>
                <h3>
                  {"Backwaters  Kochi"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Débarquement et route vers Kochi. Première promenade dans les quartiers historiques."}
                </p>
                <small>
                  {"Nuit : Kochi"}
                </small>
              </div>
            </details>
            <details id={"etape-11"}>
              <summary>
                <span>
                  {"11"}
                </span>
                <h3>
                  {"Kochi"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Découvrez les héritages de la ville, ses rues et ses ateliers. Gardez du temps pour une pause au bord de l’eau."}
                </p>
                <small>
                  {"Nuit : Kochi"}
                </small>
              </div>
            </details>
            <details id={"etape-12"}>
              <summary>
                <span>
                  {"12"}
                </span>
                <h3>
                  {"Départ de Kochi"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Transfert à l’aéroport selon votre vol."}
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
            <a className={"related-voyage"} href={"/karnataka"}>
              <img src={"/artisan-reference-opt-946.webp"} alt={"Le Karnataka, terres de royaumes"} loading={"lazy"} width={"946"} height={"570"} srcSet={"/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"} sizes={"(max-width: 700px) calc(100vw - 44px), 50vw"} decoding={"async"} />
              <div>
                <p className={"eyebrow"}>
                  {"UNE AUTRE FAÇON DE VOYAGER"}
                </p>
                <h3>
                  {"Le Karnataka, terres de royaumes"}
                </h3>
                <p>
                  {"Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa."}
                </p>
                <span className={"text-link"}>
                  {"Découvrir le parcours →"}
                </span>
              </div>
            </a>
            <a className={"related-voyage"} href={"/kerala-bien-etre"}>
              <img src={"/kerala-original-opt-770.webp"} alt={"Le Kerala, prendre soin autrement"} loading={"lazy"} width={"770"} height={"700"} srcSet={"/kerala-original-opt-480.webp 480w, /kerala-original-opt-770.webp 770w"} sizes={"(max-width: 700px) calc(100vw - 44px), 50vw"} decoding={"async"} />
              <div>
                <p className={"eyebrow"}>
                  {"UNE AUTRE FAÇON DE VOYAGER"}
                </p>
                <h3>
                  {"Le Kerala, prendre soin autrement"}
                </h3>
                <p>
                  {"Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer."}
                </p>
                <span className={"text-link"}>
                  {"Découvrir le parcours →"}
                </span>
              </div>
            </a>
            <a className={"related-voyage"} href={"/rajasthan"}>
              <img src={"/jaipur-opt-960.webp"} alt={"Le Hawa Mahal à Jaipur, au Rajasthan"} loading={"lazy"} width={"4032"} height={"3024"} srcSet={"/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"} sizes={"(max-width: 700px) calc(100vw - 44px), 50vw"} decoding={"async"} />
              <div>
                <p className={"eyebrow"}>
                  {"UNE AUTRE FAÇON DE VOYAGER"}
                </p>
                <h3>
                  {"De palais en villages."}
                </h3>
                <p>
                  {"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes."}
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
