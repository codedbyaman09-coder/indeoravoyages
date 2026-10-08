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
              {"Le Ladakh, l’essentiel — voyage sur mesure en Inde"}
            </span>
          </nav>
          <img src="/ladakh-opt-1600.webp" alt="Le Ladakh, l’essentiel" width="2048" height="1149" decoding="async" fetchPriority="high" srcSet="/ladakh-opt-480.webp 479w, /ladakh-opt-960.webp 960w, /ladakh-opt-1600.webp 1600w" sizes="100vw" />
          <div>
            <p className="eyebrow">
              {"VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE"}
            </p>
            <h1>
              {"Le Ladakh, l’essentiel"}
            </h1>
            <p>
              {"Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation."}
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
        <div className="journey-facts">
          <div>
            <span>
              {"RYTHME"}
            </span>
            <strong>
              {"Lentement, en altitude"}
            </strong>
          </div>
          <div>
            <span>
              {"PARCOURS"}
            </span>
            <strong>
              {"Delhi · Leh · Nubra · Pangong"}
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
          <a href="/creer-mon-voyage?envie=ladakh-essentiel">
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
                {"Les monastères autour de Leh"}
              </h3>
            </li>
            <li>
              <span>
                {"02"}
              </span>
              <h3>
                {"Les paysages de la vallée de Nubra"}
              </h3>
            </li>
            <li>
              <span>
                {"03"}
              </span>
              <h3>
                {"Les horizons de Pangong, selon les conditions"}
              </h3>
            </li>
          </ol>
        </section>
        <section className="page-text section">
          <h2>
            {"L’esprit du voyage."}
          </h2>
          <div>
            <p>
              {"Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment."}
            </p>
            <p>
              {"Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues."}
            </p>
          </div>
        </section>
        <section className="page-text section">
          <div>
            <p className="eyebrow">
              {"LE RYTHME DE CE PARCOURS"}
            </p>
            <h2>
              {"Le temps de s’acclimater"}
            </h2>
          </div>
          <div>
            <p>
              {"Les premières journées à Leh se préparent avec un rythme adapté. Les excursions vers Nubra et Pangong se choisissent ensuite selon les conditions, les autorisations et vos besoins."}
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
        <section className="section day-programme" id="programme">
          <div>
            <p className="eyebrow">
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
            <nav className="route-index" aria-label="Les étapes du parcours">
              <a href="#etape-1">
                <span>
                  {"01"}
                </span>
                {"Delhi & Leh"}
              </a>
              <a href="#etape-2">
                <span>
                  {"02"}
                </span>
                {"Autour de Leh"}
              </a>
              <a href="#etape-3">
                <span>
                  {"03"}
                </span>
                {"La vallée de Nubra"}
              </a>
              <a href="#etape-4">
                <span>
                  {"04"}
                </span>
                {"Pangong & retour"}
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
                  {"Delhi & Leh"}
                </h3>
                <b aria-hidden="true">
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Arriver à Leh et commencer par du repos. Nous ne concentrons pas les visites dès l’arrivée."}
                </p>
              </div>
            </details>
            <details id="etape-2">
              <summary>
                <span>
                  {"02"}
                </span>
                <h3>
                  {"Autour de Leh"}
                </h3>
                <b aria-hidden="true">
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Découvrir les monastères et les villages en fonction de votre adaptation à l’altitude."}
                </p>
              </div>
            </details>
            <details id="etape-3">
              <summary>
                <span>
                  {"03"}
                </span>
                <h3>
                  {"La vallée de Nubra"}
                </h3>
                <b aria-hidden="true">
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Traverser les paysages d’altitude lorsque les accès et les autorisations le permettent."}
                </p>
              </div>
            </details>
            <details id="etape-4">
              <summary>
                <span>
                  {"04"}
                </span>
                <h3>
                  {"Pangong & retour"}
                </h3>
                <b aria-hidden="true">
                  {"+"}
                </b>
              </summary>
              <div className="day-copy">
                <p>
                  {"Préparer cette étape selon les conditions, votre état et les temps de route. Le programme peut rester autour de Leh si cela convient mieux."}
                </p>
              </div>
            </details>
          </div>
        </section>
        <section className="page-text section">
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
            <a className="related-voyage" href="/ladakh-route">
              <img src="/ladakh-opt-960.webp" alt="Vers le Ladakh, par la route" loading="lazy" width="2048" height="1149" srcSet="/ladakh-opt-480.webp 479w, /ladakh-opt-960.webp 960w, /ladakh-opt-1600.webp 1600w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" decoding="async" />
              <div>
                <p className="eyebrow">
                  {"UNE AUTRE FAÇON DE VOYAGER"}
                </p>
                <h3>
                  {"Vers le Ladakh, par la route"}
                </h3>
                <p>
                  {"Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes."}
                </p>
                <span className="text-link">
                  {"Découvrir le parcours →"}
                </span>
              </div>
            </a>
            <a className="related-voyage" href="/sources-gange">
              <img src="/varanasi-opt-960.webp" alt="Aux sources du Gange" loading="lazy" width="1936" height="1288" srcSet="/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w" sizes="(max-width: 700px) calc(100vw - 44px), 50vw" decoding="async" />
              <div>
                <p className="eyebrow">
                  {"UNE AUTRE FAÇON DE VOYAGER"}
                </p>
                <h3>
                  {"Aux sources du Gange"}
                </h3>
                <p>
                  {"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre."}
                </p>
                <span className="text-link">
                  {"Découvrir le parcours →"}
                </span>
              </div>
            </a>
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
          </div>
        </section>
        <section className="page-cta section">
          <p className="eyebrow">
            {"LA SUITE S’ÉCRIT AVEC VOUS"}
          </p>
          <h2>
            {"Et si nous en parlions ?"}
          </h2>
          <p>
            {"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent."}
          </p>
          <a className="button gold" href="/creer-mon-voyage?envie=Le%20Ladakh,%20l%E2%80%99essentiel">
            {"Créons votre voyage"}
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
