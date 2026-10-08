export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        {"Aller au contenu"}
      </a>
      <main id="main-content">
        <section className="page-hero">
          <nav className="hero-breadcrumbs" aria-label="Fil d’Ariane">
            <a href="/">
              {"Accueil"}
            </a>
            <span>
              {"/"}
            </span>
            <span>
              {"Le Taj Mahal & les tigres."}
            </span>
          </nav>
          <img src="/taj-opt-1600.webp" alt="Le Taj Mahal et ses jardins à Agra" width="4789" height="3172" decoding="async" fetchPriority="high" srcSet="/taj-opt-480.webp 480w, /taj-opt-960.webp 960w, /taj-opt-1600.webp 1600w" sizes="100vw" />
          <div>
            <p className="eyebrow">
              {"INDE DU NORD · PALAIS & VIE SAUVAGE"}
            </p>
            <h1>
              {"Le Taj Mahal"}
              <br />
              <em>
                {"& les tigres."}
              </em>
            </h1>
            <p>
              {"Neuf jours entre patrimoine moghol, jungle et villages du Rajasthan."}
            </p>
          </div>
        </section>
        <section className="postage-strip" aria-label="Notre signature">
          <div className="postage-copy">
            <p className="eyebrow">
              {"VOYAGER AUTREMENT"}
            </p>
            <h2>
              {"L’Inde commence là où les itinéraires s’arrêtent."}
            </h2>
            <p>
              {"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."}
            </p>
          </div>
          <div className="postage-seal original-indeora-stamp" aria-hidden="true">
          </div>
        </section>
        <section className="journey-facts">
          <div>
            <span>
              <svg className="mobile-ui-icon" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2">
                </rect>
                <path d="M7 3v4m10-4v4M3 10h18">
                </path>
              </svg>
              {"DURÉE SUGGÉRÉE"}
            </span>
            <strong>
              {"9 jours / 8 nuits"}
            </strong>
          </div>
          <div>
            <span>
              <svg className="mobile-ui-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 17l5-10 5 10 5-10 3 4M3 21h18">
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
              <svg className="mobile-ui-icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="9" cy="8" r="3">
                </circle>
                <path d="M3 21v-3a6 6 0 0112 0v3m2-15a3 3 0 010 6m1 3a5 5 0 013 5">
                </path>
              </svg>
              {"VOTRE ÉQUIPE"}
            </span>
            <strong>
              {"Accompagnement francophone"}
            </strong>
          </div>
        </section>
        <nav className="journey-chapters" aria-label="Dans ce voyage">
          <a href="#moments">
            {"L’essentiel"}
          </a>
          <a href="#programme">
            {"Le parcours détaillé"}
          </a>
          <a href="#organisation">
            {"Votre confort"}
          </a>
          <a href="#autres-voyages">
            {"D’autres idées de voyage"}
          </a>
          <a href="/creer-mon-voyage?envie=triangle-or-tigres">
            {"Personnaliser ce voyage"}
          </a>
        </nav>
        <section className="journey-highlights" id="moments">
          <div>
            <p className="eyebrow">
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
                {"Le Taj Mahal et le patrimoine moghol"}
              </h3>
            </li>
            <li>
              <span>
                {"02"}
              </span>
              <h3>
                {"Des safaris à Ranthambore"}
              </h3>
            </li>
            <li>
              <span>
                {"03"}
              </span>
              <h3>
                {"Pachewar et les quartiers de Jaipur"}
              </h3>
            </li>
          </ol>
        </section>
        <section className="page-text section">
          <h2>
            {"Le fil du voyage."}
          </h2>
          <div>
            <p className="route-text">
              {"Delhi · Agra · Ranthambore · Pachewar · Jaipur"}
            </p>
            <p>
              {"Le programme ci-dessous est une proposition à personnaliser. Les horaires, les prestations et les visites seront précisés avant confirmation."}
            </p>
          </div>
        </section>
        <section className="page-text section">
          <div>
            <p className="eyebrow">
              {"LE RYTHME DE CE PARCOURS"}
            </p>
            <h2>
              {"Le patrimoine et les safaris"}
            </h2>
          </div>
          <div>
            <p>
              {"Les visites urbaines et les sorties dans le parc demandent des rythmes différents. Les créneaux, zones et autorisations de safari sont précisés selon les disponibilités."}
            </p>
            <p>
              {"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."}
            </p>
          </div>
        </section>
        <aside className="journey-reading" aria-label="Préparer ce parcours">
          <span className="eyebrow">
            {"POUR PRÉPARER CE PARCOURS"}
          </span>
          <p>
            {"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition."}
          </p>
          <nav aria-label="Conseils pour ce voyage">
            <a href="/quand-partir-inde">
              {"Choisir la saison"}
            </a>
            <a href="/voyage-chauffeur">
              {"Comprendre l’accompagnement"}
            </a>
            <a href="/conseils-pratiques">
              {"Préparer le départ"}
            </a>
          </nav>
        </aside>
        <section className="day-programme section" id="programme">
          <div>
            <p className="eyebrow">
              {"VOTRE VOYAGE, JOUR APRÈS JOUR"}
            </p>
            <h2>
              {"Le programme, jour par jour."}
            </h2>
            <a className="text-link" href="/creer-mon-voyage">
              {"PERSONNALISER CE PARCOURS"}
            </a>
            <nav className="route-index" aria-label="Les étapes du parcours">
              <a href="#etape-1">
                <span>
                  {"01"}
                </span>
                {"Arrivée à Delhi"}
              </a>
              <a href="#etape-2">
                <span>
                  {"02"}
                </span>
                {"Delhi  Agra"}
              </a>
              <a href="#etape-3">
                <span>
                  {"03"}
                </span>
                {"Taj Mahal  Ranthambore"}
              </a>
              <a href="#etape-4">
                <span>
                  {"04"}
                </span>
                {"Ranthambore"}
              </a>
              <a href="#etape-5">
                <span>
                  {"05"}
                </span>
                {"Ranthambore  Pachewar"}
              </a>
              <a href="#etape-6">
                <span>
                  {"06"}
                </span>
                {"Pachewar  Jaipur"}
              </a>
              <a href="#etape-7">
                <span>
                  {"07"}
                </span>
                {"Jaipur"}
              </a>
              <a href="#etape-8">
                <span>
                  {"08"}
                </span>
                {"Jaipur  Delhi"}
              </a>
              <a href="#etape-9">
                <span>
                  {"09"}
                </span>
                {"Départ de Delhi"}
              </a>
            </nav>
          </div>
          <div>
            <details open={true} id="etape-1">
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
              <div className="day-copy">
                <p>
                  {"Accueil à l’aéroport, installation et premières découvertes selon votre arrivée."}
                </p>
                <small>
                  {"Nuit : Delhi"}
                </small>
              </div>
            </details>
            <details id="etape-2">
              <summary>
                <span>
                  {"02"}
                </span>
                <h3>
                  {"Delhi  Agra"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Route vers Agra et découverte du fort selon le programme retenu."}
                </p>
                <small>
                  {"Nuit : Agra"}
                </small>
              </div>
            </details>
            <details id="etape-3">
              <summary>
                <span>
                  {"03"}
                </span>
                <h3>
                  {"Taj Mahal  Ranthambore"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Visite du Taj Mahal hors vendredi, puis route vers Ranthambore."}
                </p>
                <small>
                  {"Nuit : Ranthambore"}
                </small>
              </div>
            </details>
            <details id="etape-4">
              <summary>
                <span>
                  {"04"}
                </span>
                <h3>
                  {"Ranthambore"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Safaris à organiser selon les créneaux disponibles. Les observations de faune ne sont jamais garanties."}
                </p>
                <small>
                  {"Nuit : Ranthambore"}
                </small>
              </div>
            </details>
            <details id="etape-5">
              <summary>
                <span>
                  {"05"}
                </span>
                <h3>
                  {"Ranthambore  Pachewar"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Route vers Pachewar et halte dans un Rajasthan rural."}
                </p>
                <small>
                  {"Nuit : Pachewar"}
                </small>
              </div>
            </details>
            <details id="etape-6">
              <summary>
                <span>
                  {"06"}
                </span>
                <h3>
                  {"Pachewar  Jaipur"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Prenez le temps d’une promenade avant de rejoindre Jaipur."}
                </p>
                <small>
                  {"Nuit : Jaipur"}
                </small>
              </div>
            </details>
            <details id="etape-7">
              <summary>
                <span>
                  {"07"}
                </span>
                <h3>
                  {"Jaipur"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Découvrez Amber, les marchés et les palais selon vos envies."}
                </p>
                <small>
                  {"Nuit : Jaipur"}
                </small>
              </div>
            </details>
            <details id="etape-8">
              <summary>
                <span>
                  {"08"}
                </span>
                <h3>
                  {"Jaipur  Delhi"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Retour vers la capitale et dernière soirée avant le départ."}
                </p>
                <small>
                  {"Nuit : Delhi"}
                </small>
              </div>
            </details>
            <details id="etape-9">
              <summary>
                <span>
                  {"09"}
                </span>
                <h3>
                  {"Départ de Delhi"}
                </h3>
                <b>
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Transfert à l’aéroport selon vos horaires."}
                </p>
                <small>
                  {"Fin du voyage"}
                </small>
              </div>
            </details>
          </div>
        </section>
        <section className="page-text section">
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
        <section className="journey-logistics" id="organisation">
          <article>
            <p className="eyebrow">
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
            <p className="eyebrow">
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
            <p className="eyebrow">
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
        <section className="journey-questions section">
          <p className="eyebrow">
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
            <a className="text-link" href="/faq">
              {"Toutes les questions fréquentes →"}
            </a>
          </p>
        </section>
        <section className="related-journeys section" id="autres-voyages">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {"PROLONGER L’INSPIRATION"}
              </p>
              <h2>
                {"D’autres itinéraires à découvrir."}
              </h2>
            </div>
            <a className="text-link" href="/voyages">
              {"Toute notre collection →"}
            </a>
          </div>
          <div className="related-grid">
            <a className="related-voyage" href="/rajasthan">
              <img src="/jaipur-opt-960.webp" alt="Le Hawa Mahal à Jaipur, au Rajasthan" loading="lazy" width="4032" height="3024" srcSet="/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" decoding="async" />
              <div>
                <p className="eyebrow">
                  {"UNE AUTRE FAÇON DE VOYAGER"}
                </p>
                <h3>
                  {"De palais en villages."}
                </h3>
                <p>
                  {"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes."}
                </p>
                <span className="text-link">
                  {"Découvrir le parcours →"}
                </span>
              </div>
            </a>
            <a className="related-voyage" href="/rajasthan-rural">
              <img src="/jaipur-opt-960.webp" alt="Le Rajasthan, à hauteur de village" loading="lazy" width="4032" height="3024" srcSet="/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" decoding="async" />
              <div>
                <p className="eyebrow">
                  {"UNE AUTRE FAÇON DE VOYAGER"}
                </p>
                <h3>
                  {"Le Rajasthan, à hauteur de village"}
                </h3>
                <p>
                  {"Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan."}
                </p>
                <span className="text-link">
                  {"Découvrir le parcours →"}
                </span>
              </div>
            </a>
            <a className="related-voyage" href="/parfums-du-sud">
              <img src="/south-reference-opt-942.webp" alt="Paysages et patrimoine de l’Inde" loading="lazy" width="942" height="576" srcSet="/south-reference-opt-480.webp 480w, /south-reference-opt-942.webp 942w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" decoding="async" />
              <div>
                <p className="eyebrow">
                  {"UNE AUTRE FAÇON DE VOYAGER"}
                </p>
                <h3>
                  {"Les parfums du Sud."}
                </h3>
                <p>
                  {"Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape."}
                </p>
                <span className="text-link">
                  {"Découvrir le parcours →"}
                </span>
              </div>
            </a>
          </div>
        </section>
        <section className="page-cta section">
          <p className="eyebrow">
            {"IMAGINONS LA SUITE ENSEMBLE"}
          </p>
          <h2>
            {"Ce voyage peut devenir le vôtre."}
          </h2>
          <p>
            {"Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous."}
          </p>
          <a className="button gold" href="/creer-mon-voyage">
            {"PARLONS DE VOTRE VOYAGE"}
          </a>
        </section>
        <section className="why-indeora section" aria-label="Pourquoi voyager avec Indeora">
          <div className="why-heading">
            <div>
              <p className="eyebrow">
                {"L’ATTENTION INDEORA"}
              </p>
              <h2>
                {"Pourquoi voyager "}
                <em>
                  {"avec Indeora ?"}
                </em>
              </h2>
            </div>
            <a className="text-link" href="/a-propos">
              {"Rencontrer notre équipe →"}
            </a>
          </div>
          <div className="why-grid">
            <article>
              <span className="why-illustration why-illustration-1" aria-hidden="true">
              </span>
              <h3>
                {"Experts locaux"}
              </h3>
              <p>
                {"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."}
              </p>
            </article>
            <article>
              <span className="why-illustration why-illustration-2" aria-hidden="true">
              </span>
              <h3>
                {"Voyages sur mesure"}
              </h3>
              <p>
                {"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."}
              </p>
            </article>
            <article>
              <span className="why-illustration why-illustration-3" aria-hidden="true">
              </span>
              <h3>
                {"Guides privés"}
              </h3>
              <p>
                {"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."}
              </p>
            </article>
            <article>
              <span className="why-illustration why-illustration-4" aria-hidden="true">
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
    </>
  );
}
