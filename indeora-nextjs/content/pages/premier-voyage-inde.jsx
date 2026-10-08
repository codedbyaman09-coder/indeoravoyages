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
            <span>{"Votre premier voyage en Inde"}</span>
          </nav>

          <img
            src="/jaipur-opt-1600.webp"
            alt="L’architecture du Hawa Mahal à Jaipur"
            width="4032"
            height="3024"
            decoding="async"
            fetchPriority="high"
            srcSet="/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"
            sizes="100vw"
          />

          <div className="hero-page-copy">
            <p className="eyebrow">{"GUIDE DE VOYAGE EN INDE"}</p>

            <h1>{"Votre premier voyage en Inde"}</h1>

            <p>
              {"Les bons choix pour découvrir l’Inde avec une agence locale francophone."}
            </p>
          </div>

          <figcaption className="page-hero-caption">
            {"LES PREMIERS REGARDS"}
          </figcaption>
        </section>

        <nav className="reading-index" aria-label="Sommaire de cette page">
          <span>{"Dans cette page"}</span>

          <a href="#lecture-1">{"Commencer par vos envies"}</a>
          <a href="#lecture-2">{"Comprendre les distances"}</a>
          <a href="#lecture-3">{"Un accompagnement clair"}</a>
          <a href="#lecture-4">{"Avant de partir"}</a>
        </nav>

        <section className="page-text section" id="lecture-1">
          <h2>{"Commencer par vos envies"}</h2>

          <div>
            <p>
              {"Palais, rencontres, nature ou spiritualité : vos centres d’intérêt aident à choisir une région. Pour un premier voyage, il est souvent agréable de limiter les changements et d’approfondir quelques étapes."}
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-2">
          <h2>{"Comprendre les distances"}</h2>

          <div>
            <p>
              {"La carte ne dit pas tout. Le trafic, les visites en route et les conditions locales influencent les journées. Nous précisons les liaisons pour que vous sachiez à quoi vous attendre."}
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-3">
          <h2>{"Un accompagnement clair"}</h2>

          <div>
            <p>
              {"Chauffeur, guide et assistance correspondent à des services différents. Votre devis précise qui vous accompagne, dans quelle langue et pour quelles étapes."}
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-4">
          <h2>{"Avant de partir"}</h2>

          <div>
            <p>
              {"Vérifiez les formalités auprès des sources officielles, votre assurance et les informations liées à votre situation personnelle. Notre guide pratique et notre FAQ vous aident à préparer vos questions."}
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
            href="/creer-mon-voyage?envie=Votre%20premier%20voyage%20en%20Inde"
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