export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        {"Aller au contenu"}
      </a>

      <main id="main-content">
        <section className="page-hero">
          <nav className="hero-breadcrumbs" aria-label="Fil d’Ariane">
            <a href="/">{"Accueil"}</a>
            <span>{"/"}</span>
            <span>{"Quand partir en Inde ?"}</span>
          </nav>

          <img
            src="/ladakh-opt-1600.webp"
            alt="Le monastère de Thiksey dans les paysages du Ladakh"
            width="2048"
            height="1149"
            decoding="async"
            fetchPriority="high"
            srcSet="/ladakh-opt-480.webp 479w, /ladakh-opt-960.webp 960w, /ladakh-opt-1600.webp 1600w"
            sizes="100vw"
          />

          <div className="hero-page-copy">
            <p className="eyebrow">{"GUIDE DE VOYAGE EN INDE"}</p>

            <h1>{"Quand partir en Inde ?"}</h1>

            <p>
              {"Une destination, une saison, votre rythme. En Inde, le bon moment se choisit région par région."}
            </p>
          </div>

          <figcaption className="page-hero-caption">
            {"CHOISIR LE BON HORIZON"}
          </figcaption>
        </section>

        <nav className="reading-index" aria-label="Sommaire de cette page">
          <span>{"Dans cette page"}</span>

          <a href="#lecture-1">{"Douze mois. Plusieurs horizons."}</a>
          <a href="#lecture-2">{"Le Nord et le Rajasthan"}</a>
          <a href="#lecture-3">{"L’Inde du Sud"}</a>
          <a href="#lecture-4">{"Ladakh et Himalaya"}</a>
          <a href="#lecture-5">{"Voyager pour une fête"}</a>

          <a href="#lecture-6">
            {"Votre voyage ne tient pas dans une seule saison."}
          </a>
        </nav>

        <section className="season-editorial section" id="lecture-1">
          <div>
            <p className="eyebrow">
              {"LE BON MOMENT POUR LA BONNE INDE"}
            </p>

            <h2>
              {"Douze mois. "}
              <em>{"Plusieurs horizons."}</em>
            </h2>

            <p>
              {"Ces repères climatiques orientent votre projet. L’altitude, le parcours et les conditions de l’année restent déterminants."}
            </p>
          </div>

          <div className="season-table-wrap">
            <table className="season-table">
              <caption>
                {"Repères pour choisir votre période de voyage"}
              </caption>

              <thead>
                <tr>
                  <th scope="col">{"Période"}</th>
                  <th scope="col">{"Idées de parcours"}</th>
                  <th scope="col">{"À prévoir"}</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <th scope="row" data-label="Période">
                    {"Novembre – février"}
                  </th>

                  <td data-label="Idées de parcours">
                    {"Rajasthan, Triangle d’or, Kerala"}
                  </td>

                  <td data-label="À prévoir">
                    {"Matins frais au Nord ; réserver tôt les périodes de fêtes."}
                  </td>
                </tr>

                <tr>
                  <th scope="row" data-label="Période">
                    {"Mars – avril"}
                  </th>

                  <td data-label="Idées de parcours">
                    {"Nord culturel selon les températures, séjours adaptés au Sud"}
                  </td>

                  <td data-label="À prévoir">
                    {"La chaleur augmente ; privilégier les visites matinales et les pauses."}
                  </td>
                </tr>

                <tr>
                  <th scope="row" data-label="Période">
                    {"Mai – juin"}
                  </th>

                  <td data-label="Idées de parcours">
                    {"Préparer les parcours de montagne selon l’ouverture des accès"}
                  </td>

                  <td data-label="À prévoir">
                    {"Forte chaleur dans les plaines ; vérifier les conditions des routes."}
                  </td>
                </tr>

                <tr>
                  <th scope="row" data-label="Période">
                    {"Juin – septembre"}
                  </th>

                  <td data-label="Idées de parcours">
                    {"Ladakh et route himalayenne lorsque les accès le permettent"}
                  </td>

                  <td data-label="À prévoir">
                    {"Acclimatation, météo et marge dans le programme ; mousson dans de nombreuses autres régions."}
                  </td>
                </tr>

                <tr>
                  <th scope="row" data-label="Période">
                    {"Octobre"}
                  </th>

                  <td data-label="Idées de parcours">
                    {"Retour vers le Nord ; transitions régionales à étudier"}
                  </td>

                  <td data-label="À prévoir">
                    {"Vérifier les fêtes et les pluies sur chaque étape, notamment au Sud."}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="page-text section" id="lecture-2">
          <h2>{"Le Nord et le Rajasthan"}</h2>

          <div>
            <p>
              {"L’automne, l’hiver et le début du printemps sont souvent privilégiés pour les découvertes culturelles. Les températures changent entre le désert, les villes et les régions de montagne. Nous ajustons les visites et les horaires selon vos dates."}
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-3">
          <h2>{"L’Inde du Sud"}</h2>

          <div>
            <p>
              {"Kerala et Tamil Nadu ne suivent pas exactement le même rythme climatique. Un circuit combiné demande de regarder les étapes plutôt que de choisir une seule règle pour tout le Sud."}
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-4">
          <h2>{"Ladakh et Himalaya"}</h2>

          <div>
            <p>
              {"Les routes et certaines activités dépendent de la saison et des conditions. Le programme prévoit aussi l’acclimatation, les autorisations nécessaires et la possibilité de modifier une étape."}
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-5">
          <h2>{"Voyager pour une fête"}</h2>

          <div>
            <p>
              {"Les fêtes peuvent guider votre séjour. Leurs dates, la fréquentation et les réservations sont vérifiées pour l’année retenue. Consultez nos inspirations pour découvrir les grandes périodes."}
            </p>
          </div>
        </section>

        <section className="section">
          <div className="guide-links">
            <a href="/conseils-pratiques">{"Le guide pratique"}</a>
            <a href="/faq">{"Vos questions"}</a>
            <a href="/voyages">{"Nos itinéraires"}</a>
            <a href="/inspirations">{"Les festivals"}</a>
          </div>
        </section>

        <section className="season-decisions section" id="lecture-6">
          <p className="eyebrow">{"CHOISIR AVEC NUANCE"}</p>

          <h2>
            {"Votre voyage ne tient pas "}
            <em>{"dans une seule saison."}</em>
          </h2>

          <div className="related-grid">
            <article>
              <h3>{"Vos dates sont fixes ?"}</h3>

              <p>
                {"Nous partons de votre calendrier pour choisir les régions et les horaires les plus cohérents. Une envie de palais, de montagne ou de mer demande parfois un parcours différent."}
              </p>

              <a
                className="text-link"
                href="/creer-mon-voyage?envie=Mes%20dates%20sont%20fixes"
              >
                {"Partager mes dates →"}
              </a>
            </article>

            <article>
              <h3>{"Vous rêvez d’une fête ?"}</h3>

              <p>
                {"Holi, Diwali ou Onam peuvent devenir le fil du séjour. Les dates de l’année, les lieux de célébration et les disponibilités sont vérifiés avant de construire le parcours."}
              </p>

              <a className="text-link" href="/inspirations">
                {"Explorer les festivals →"}
              </a>
            </article>

            <article>
              <h3>{"Vous voyagez en famille ?"}</h3>

              <p>
                {"Le rythme, les trajets et les pauses comptent autant que la météo. Nous discutons des âges et des habitudes de chacun pour adapter les journées."}
              </p>

              <a className="text-link" href="/voyage-famille-inde">
                {"Voyager en famille →"}
              </a>
            </article>
          </div>

          <p className="source-note">
            {"Repères : "}
            <a
              href="https://www.tourism.rajasthan.gov.in/best-time-to-visit.html"
              target="_blank"
              rel="noopener"
            >
              {"Rajasthan Tourism"}
            </a>
            {", "}
            <a
              href="https://www.incredibleindia.gov.in/en/kerala/alappuzha/kerala-a-quick-and-handy-tarvel-guide"
              target="_blank"
              rel="noopener"
            >
              {"Incredible India · Kerala"}
            </a>
            {" et "}
            <a
              href="https://www.incredibleindia.gov.in/en/himachal-pradesh/keylong/sarchu"
              target="_blank"
              rel="noopener"
            >
              {"route vers le Ladakh"}
            </a>
            {"."}
          </p>
        </section>

        <section className="page-cta section">
          <p className="eyebrow">{"LA SUITE S’ÉCRIT AVEC VOUS"}</p>

          <h2>{"Et si nous en parlions ?"}</h2>

          <p>
            {"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent."}
          </p>

          <a
            className="button gold"
            href="/creer-mon-voyage?envie=Quand%20partir%20en%20Inde%20?"
          >
            {"Créons votre voyage"}
          </a>
        </section>

        <section
          className="why-indeora section"
          aria-label="Pourquoi voyager avec Indeora"
        >
          <div className="why-heading">
            <div>
              <p className="eyebrow">{"L’ATTENTION INDEORA"}</p>

              <h2>
                {"Pourquoi voyager "}
                <em>{"avec Indeora ?"}</em>
              </h2>
            </div>

            <a className="text-link" href="/a-propos">
              {"Rencontrer notre équipe →"}
            </a>
          </div>

          <div className="why-grid">
            <article>
              <span
                className="why-illustration why-illustration-1"
                aria-hidden="true"
              ></span>

              <h3>{"Experts locaux"}</h3>

              <p>
                {"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."}
              </p>
            </article>

            <article>
              <span
                className="why-illustration why-illustration-2"
                aria-hidden="true"
              ></span>

              <h3>{"Voyages sur mesure"}</h3>

              <p>
                {"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."}
              </p>
            </article>

            <article>
              <span
                className="why-illustration why-illustration-3"
                aria-hidden="true"
              ></span>

              <h3>{"Guides privés"}</h3>

              <p>
                {"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."}
              </p>
            </article>

            <article>
              <span
                className="why-illustration why-illustration-4"
                aria-hidden="true"
              ></span>

              <h3>{"Assistance voyage 24h/24 et 7j/7"}</h3>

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