import type { Metadata } from "next";

import PageBehaviour from "../../_components/PageBehaviour";

export const metadata: Metadata = {
  title: "Le Rajasthan, à hauteur de village — voyage sur mesure en Inde | Indeora Voyages",
  description:
    "Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/rajasthan-rural.html#page\", \"url\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/rajasthan-rural.html\", \"name\": \"Le Rajasthan, à hauteur de village — voyage sur mesure en Inde | Indeora Voyages\", \"description\": \"Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.\", \"inLanguage\": \"fr\", \"isPartOf\": {\"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/#website\"}, \"keywords\": \"Indeora Voyages, voyage en Inde, Le Rajasthan, à hauteur de village — voyage sur mesure en Inde, circuit Rajasthan, voyage Rajasthan, Jaipur, Udaipur\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Le Rajasthan, à hauteur de village — voyage sur mesure en Inde\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/rajasthan-rural.html\"}]}]}" }} />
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
              {"Le Rajasthan, à hauteur de village — voyage sur mesure en Inde"}
            </span>
          </nav>
          <img src={"/jaipur-opt-1600.webp"} alt={"Le Rajasthan, à hauteur de village"} width={"4032"} height={"3024"} decoding={"async"} fetchPriority={"high"} srcSet={"/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"} sizes={"100vw"} />
          <div>
            <p className={"eyebrow"}>
              {"VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE"}
            </p>
            <h1>
              {"Le Rajasthan, à hauteur de village"}
            </h1>
            <p>
              {"Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan."}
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
        <div className={"journey-facts"}>
          <div>
            <span>
              {"RYTHME"}
            </span>
            <strong>
              {"18 jours suggérés"}
            </strong>
          </div>
          <div>
            <span>
              {"PARCOURS"}
            </span>
            <strong>
              {"Delhi · Mandawa · Raisar · Phalodi · Bishnoi · Ranakpur · Udaipur · Bundi · Ranthambore · Jaipur · Agra"}
            </strong>
          </div>
          <div>
            <span>
              {"FORMULE"}
            </span>
            <strong>
              {"Sur mesure · devis personnalisé"}
            </strong>
          </div>
        </div>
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
          <a href={"/creer-mon-voyage?envie=rajasthan-rural"}>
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
                {"Le désert de Raisar et les villages"}
              </h3>
            </li>
            <li>
              <span>
                {"02"}
              </span>
              <h3>
                {"Les paysages de l’Aravalli"}
              </h3>
            </li>
            <li>
              <span>
                {"03"}
              </span>
              <h3>
                {"Bundi, les parcs et le Rajasthan rural"}
              </h3>
            </li>
          </ol>
        </section>
        <section className={"page-text section"}>
          <h2>
            {"L’esprit du voyage."}
          </h2>
          <div>
            <p>
              {"Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment."}
            </p>
            <p>
              {"Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues."}
            </p>
          </div>
        </section>
        <section className={"page-text section"}>
          <div>
            <p className={"eyebrow"}>
              {"LE RYTHME DE CE PARCOURS"}
            </p>
            <h2>
              {"Les rencontres et la nature"}
            </h2>
          </div>
          <div>
            <p>
              {"Donner du temps aux villages et aux paysages. Les observations d’animaux dépendent des conditions et des possibilités locales ; elles ne sont jamais garanties."}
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
        <section className={"section day-programme"} id={"programme"}>
          <div>
            <p className={"eyebrow"}>
              {"LES GRANDES ÉTAPES"}
            </p>
            <h2>
              {"Un fil conducteur. "}
              <em>
                {"Votre liberté."}
              </em>
            </h2>
            <p>
              {"Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis."}
            </p>
            <nav className={"route-index"} aria-label={"Les étapes du parcours"}>
              <a href={"#etape-1"}>
                <span>
                  {"01"}
                </span>
                {"Delhi & Mandawa"}
              </a>
              <a href={"#etape-2"}>
                <span>
                  {"02"}
                </span>
                {"Raisar, Phalodi & Kheechan"}
              </a>
              <a href={"#etape-3"}>
                <span>
                  {"03"}
                </span>
                {"Bishnoi & Ranakpur"}
              </a>
              <a href={"#etape-4"}>
                <span>
                  {"04"}
                </span>
                {"Udaipur, Chittorgarh & Menal"}
              </a>
              <a href={"#etape-5"}>
                <span>
                  {"05"}
                </span>
                {"Bundi, Ranthambore & Pachewar"}
              </a>
              <a href={"#etape-6"}>
                <span>
                  {"06"}
                </span>
                {"Jaipur, Bharatpur & Agra"}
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
                  {"Delhi & Mandawa"}
                </h3>
                <b aria-hidden={"true"}>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Arriver doucement puis rejoindre le Shekhawati et ses havelis peintes."}
                </p>
              </div>
            </details>
            <details id={"etape-2"}>
              <summary>
                <span>
                  {"02"}
                </span>
                <h3>
                  {"Raisar, Phalodi & Kheechan"}
                </h3>
                <b aria-hidden={"true"}>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Traverser le désert, découvrir les villages et observer les oiseaux lorsque la saison s’y prête."}
                </p>
              </div>
            </details>
            <details id={"etape-3"}>
              <summary>
                <span>
                  {"03"}
                </span>
                <h3>
                  {"Bishnoi & Ranakpur"}
                </h3>
                <b aria-hidden={"true"}>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Rencontrer les communautés locales avec un accompagnateur, puis rejoindre les collines de l’Aravalli. Une sortie nature se prépare selon les conditions et les disponibilités."}
                </p>
              </div>
            </details>
            <details id={"etape-4"}>
              <summary>
                <span>
                  {"04"}
                </span>
                <h3>
                  {"Udaipur, Chittorgarh & Menal"}
                </h3>
                <b aria-hidden={"true"}>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Alterner les rives du lac, les forteresses et une halte à Menal pour donner de l’espace au voyage."}
                </p>
              </div>
            </details>
            <details id={"etape-5"}>
              <summary>
                <span>
                  {"05"}
                </span>
                <h3>
                  {"Bundi, Ranthambore & Pachewar"}
                </h3>
                <b aria-hidden={"true"}>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Explorer Bundi, prévoir des safaris réservés à l’avance et retrouver le Rajasthan rural. L’observation des animaux reste aléatoire."}
                </p>
              </div>
            </details>
            <details id={"etape-6"}>
              <summary>
                <span>
                  {"06"}
                </span>
                <h3>
                  {"Jaipur, Bharatpur & Agra"}
                </h3>
                <b aria-hidden={"true"}>
                  {"+"}
                </b>
              </summary>
              <div className={"day-copy"}>
                <p>
                  {"Terminer par Jaipur, une étape nature à Bharatpur selon la saison et le Taj Mahal, avant le retour à Delhi."}
                </p>
              </div>
            </details>
          </div>
        </section>
        <section className={"page-text section"}>
          <h2>
            {"Ce que nous choisissons ensemble."}
          </h2>
          <div>
            <p>
              {"Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux."}
            </p>
            <p>
              {"Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite."}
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
            {"LA SUITE S’ÉCRIT AVEC VOUS"}
          </p>
          <h2>
            {"Et si nous en parlions ?"}
          </h2>
          <p>
            {"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent."}
          </p>
          <a className={"button gold"} href={"/creer-mon-voyage?envie=Le%20Rajasthan,%20%C3%A0%20hauteur%20de%20village"}>
            {"Créons votre voyage"}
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
