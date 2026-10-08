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
            <span>
              {"Voyage Rishikesh · Varanasi · Bengale — circuit privé sur mesure"}
            </span>
          </nav>

          <img
            src="/varanasi-opt-1600.webp"
            alt="Suivre le courant.  Écouter une ville. "
            width="1936"
            height="1288"
            decoding="async"
            fetchPriority="high"
            srcSet="/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w"
            sizes="100vw"
          />

          <div>
            <p className="eyebrow">
              {"DESTINATION · Rishikesh · Varanasi · Bengale"}
            </p>

            <h1>
              {"Suivre le courant."}
              <br />
              <em>{"Écouter une ville."}</em>
            </h1>

            <p>
              {"Le Gange traverse des paysages et des traditions vivantes. Nous proposons de les découvrir sans transformer les lieux de pratique en spectacles."}
            </p>
          </div>
        </section>

        <section className="postage-strip" aria-label="Notre signature">
          <div className="postage-copy">
            <p className="eyebrow">{"VOYAGER AUTREMENT"}</p>

            <h2>
              {"L’Inde commence là où les itinéraires s’arrêtent."}
            </h2>

            <p>
              {"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."}
            </p>
          </div>

          <div
            className="postage-seal original-indeora-stamp"
            aria-hidden="true"
          ></div>
        </section>

        <section className="page-text section" id="lecture-1">
          <h2>{"Prendre le temps de découvrir."}</h2>

          <div>
            <p>
              {"Le Gange traverse des paysages et des traditions vivantes. Nous proposons de les découvrir sans transformer les lieux de pratique en spectacles."}
            </p>

            <p>
              {"Votre itinéraire se construit à partir de vos dates, de la durée du séjour et des distances entre les étapes. Nous vous aidons à choisir une région ou à en associer plusieurs lorsque le rythme le permet."}
            </p>
          </div>
        </section>

        <section className="section">
          <div className="page-cards">
            <a className="page-card" href="/sources-gange">
              <img
                src="/varanasi-opt-960.webp"
                alt="Aux sources du Gange"
                loading="lazy"
                width="1936"
                height="1288"
                decoding="async"
                srcSet="/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <div>
                <p className="eyebrow">{"Culture & spiritualité"}</p>
                <h3>{"Aux sources du Gange"}</h3>
                <p>{"Rishikesh, Haridwar et Varanasi."}</p>

                <span className="text-link">
                  {"Découvrir ce voyage"}
                </span>
              </div>
            </a>

            <a className="page-card" href="/gange-bengale">
              <img
                src="/varanasi-opt-960.webp"
                alt="Du Gange au Bengale"
                loading="lazy"
                width="1936"
                height="1288"
                decoding="async"
                srcSet="/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <div>
                <p className="eyebrow">{"Voyage culturel"}</p>
                <h3>{"Du Gange au Bengale"}</h3>
                <p>{"Varanasi, Patna et Kolkata."}</p>

                <span className="text-link">
                  {"Découvrir ce voyage"}
                </span>
              </div>
            </a>
          </div>
        </section>

        <section className="page-text section" id="lecture-2">
          <h2>{"Une organisation à votre mesure."}</h2>

          <div>
            <p>
              {"Les hébergements, les visites et les transports sont précisés dans une proposition écrite. Nous pouvons prévoir un chauffeur privé et des guides francophones selon le parcours et les disponibilités."}
            </p>

            <p>
              {"Le meilleur moment dépend des étapes choisies et de ce que vous souhaitez vivre. Nous vérifions les conditions locales avant de confirmer votre voyage."}
            </p>
          </div>
        </section>

        <section className="page-cta section">
          <p className="eyebrow">{"LA SUITE S’ÉCRIT AVEC VOUS"}</p>
          <h2>{"Et si nous en parlions ?"}</h2>

          <p>
            {"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent."}
          </p>

          <a
            className="button gold"
            href="/creer-mon-voyage?envie=Rishikesh%20%C2%B7%20Varanasi%20%C2%B7%20Bengale"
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