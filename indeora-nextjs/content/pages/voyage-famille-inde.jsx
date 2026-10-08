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
            <span>{"Voyager en Inde en famille"}</span>
          </nav>

          <img
            src="/taj-opt-1600.webp"
            alt="Jardins et architecture du Taj Mahal à Agra"
            width="4789"
            height="3172"
            decoding="async"
            fetchPriority="high"
            srcSet="/taj-opt-480.webp 480w, /taj-opt-960.webp 960w, /taj-opt-1600.webp 1600w"
            sizes="100vw"
          />

          <div className="hero-page-copy">
            <p className="eyebrow">{"GUIDE DE VOYAGE EN INDE"}</p>

            <h1>{"Voyager en Inde en famille"}</h1>

            <p>
              {"Un voyage privé en Inde adapté aux enfants et aux adultes."}
            </p>
          </div>

          <figcaption className="page-hero-caption">
            {"DÉCOUVRIR ENSEMBLE"}
          </figcaption>
        </section>

        <nav className="reading-index" aria-label="Sommaire de cette page">
          <span>{"Dans cette page"}</span>

          <a href="#lecture-1">{"Moins d’étapes, plus de temps"}</a>
          <a href="#lecture-2">{"Choisir les expériences"}</a>
          <a href="#lecture-3">{"Le confort du quotidien"}</a>
          <a href="#lecture-4">{"Le parcours qui vous ressemble"}</a>
        </nav>

        <section className="page-text section" id="lecture-1">
          <h2>{"Moins d’étapes, plus de temps"}</h2>

          <div>
            <p>
              {"Un parcours réussi en famille laisse de l’espace aux pauses. Nous discutons de l’âge des enfants, des habitudes de chacun et du temps de route que vous souhaitez accepter."}
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-2">
          <h2>{"Choisir les expériences"}</h2>

          <div>
            <p>
              {"Un atelier, une promenade et une découverte nature peuvent compléter les visites de patrimoine. Les activités sont choisies selon les prestataires, l’âge et les conditions sur place."}
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-3">
          <h2>{"Le confort du quotidien"}</h2>

          <div>
            <p>
              {"Configuration des chambres, repas, transferts et besoins particuliers sont précisés avant réservation. Vous pouvez nous indiquer vos contraintes pour que nous vérifiions les possibilités."}
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-4">
          <h2>{"Le parcours qui vous ressemble"}</h2>

          <div>
            <p>
              {"Le Rajasthan, le Triangle d’or ou le Sud sont des points de départ possibles. Nous préférons choisir avec vous une région et un rythme plutôt que multiplier les étapes."}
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

        <section className="page-cta section">
          <p className="eyebrow">{"LA SUITE S’ÉCRIT AVEC VOUS"}</p>

          <h2>{"Et si nous en parlions ?"}</h2>

          <p>
            {"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent."}
          </p>

          <a
            className="button gold"
            href="/creer-mon-voyage?envie=Voyager%20en%20Inde%20en%20famille"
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