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
              {"Voyage sur mesure en Inde — agence locale francophone"}
            </span>
          </nav>

          <img
            src="/hero-reference-opt-1600.webp"
            alt="L’Inde,  à votre façon. "
            width="1898"
            height="550"
            decoding="async"
            fetchPriority="high"
            srcSet="/hero-reference-opt-480.webp 480w, /hero-reference-opt-960.webp 959w, /hero-reference-opt-1600.webp 1600w"
            sizes="100vw"
          />

          <div>
            <p className="eyebrow">{"VOYAGE SUR MESURE EN INDE"}</p>

            <h1>
              {"L’Inde,"}
              <br />
              <em>{"à votre façon."}</em>
            </h1>

            <p>
              {"Des rencontres, des lieux et un rythme choisis pour vous. Avec l’expérience d’une équipe locale francophone."}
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

        <nav className="reading-index" aria-label="Sommaire de cette page">
          <span>{"Dans cette page"}</span>

          <a href="#lecture-1">{"Un voyage qui suit vos envies."}</a>

          <a href="#lecture-2">
            {"Votre Inde. Votre premier chapitre."}
          </a>

          <a href="#lecture-3">
            {"Un voyage qui vous ressemble, étape par étape."}
          </a>
        </nav>

        <section className="section bespoke-intro" id="lecture-1">
          <div>
            <p className="eyebrow">{"LA LIBERTÉ D’UN VOYAGE PRIVÉ"}</p>

            <h2>
              {"Un voyage qui suit "}
              <em>{"vos envies."}</em>
            </h2>

            <p>
              {"En couple, en famille ou entre amis, votre circuit commence par une conversation. Ce que vous aimez voir, le temps que vous souhaitez prendre et les moments que vous voulez partager."}
            </p>

            <p>
              {"Nous accordons les étapes, les hébergements et les rencontres à votre façon de voyager."}
            </p>
          </div>

          <img
            src="/postcard-natural.webp"
            alt="Carte postale de bienvenue en Inde"
            width="880"
            height="567"
            decoding="async"
            loading="lazy"
          />
        </section>

        <section className="section" id="lecture-2">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{"LES POSSIBLES"}</p>

              <h2>
                {"Votre Inde. "}
                <em>{"Votre premier chapitre."}</em>
              </h2>
            </div>
          </div>

          <div className="page-cards">
            <a className="page-card" href="/rajasthan">
              <img
                src="/jaipur-opt-960.webp"
                alt="Culture & rencontres"
                loading="lazy"
                width="4032"
                height="3024"
                decoding="async"
                srcSet="/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <div>
                <p className="eyebrow">{"Rajasthan"}</p>

                <h3>{"Culture & rencontres"}</h3>

                <p>
                  {"Forteresses, villes anciennes et conversations au fil du voyage."}
                </p>

                <span className="text-link">
                  {"Découvrir ce voyage"}
                </span>
              </div>
            </a>

            <a className="page-card" href="/kerala-bien-etre">
              <img
                src="/kerala-opt-960.webp"
                alt="Nature & douceur"
                loading="lazy"
                width="4032"
                height="2688"
                decoding="async"
                srcSet="/kerala-opt-480.webp 480w, /kerala-opt-960.webp 960w, /kerala-opt-1600.webp 1600w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <div>
                <p className="eyebrow">{"Kerala"}</p>

                <h3>{"Nature & douceur"}</h3>

                <p>
                  {"Quelques étapes bien choisies, et le temps de s’y sentir bien."}
                </p>

                <span className="text-link">
                  {"Découvrir ce voyage"}
                </span>
              </div>
            </a>

            <a className="page-card" href="/sources-gange">
              <img
                src="/varanasi-opt-960.webp"
                alt="Spiritualité & curiosité"
                loading="lazy"
                width="1936"
                height="1288"
                decoding="async"
                srcSet="/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <div>
                <p className="eyebrow">{"Gange"}</p>

                <h3>{"Spiritualité & curiosité"}</h3>

                <p>
                  {"Observer les traditions vivantes avec respect et sensibilité."}
                </p>

                <span className="text-link">
                  {"Découvrir ce voyage"}
                </span>
              </div>
            </a>

            <a className="page-card" href="/ladakh-essentiel">
              <img
                src="/ladakh-opt-960.webp"
                alt="Horizon & grands espaces"
                loading="lazy"
                width="2048"
                height="1149"
                decoding="async"
                srcSet="/ladakh-opt-480.webp 479w, /ladakh-opt-960.webp 960w, /ladakh-opt-1600.webp 1600w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <div>
                <p className="eyebrow">{"Ladakh"}</p>

                <h3>{"Horizon & grands espaces"}</h3>

                <p>
                  {"Un programme qui respecte les distances et l’altitude."}
                </p>

                <span className="text-link">
                  {"Découvrir ce voyage"}
                </span>
              </div>
            </a>
          </div>
        </section>

        <section className="section planning-steps" id="lecture-3">
          <p className="eyebrow">{"NOTRE PROCESSUS"}</p>

          <h2>
            {"Un voyage qui vous ressemble, "}
            <em>{"étape par étape."}</em>
          </h2>

          <div>
            <article>
              <span>{"01"}</span>

              <h3>{"Vous nous racontez."}</h3>

              <p>
                {"Vos dates, votre budget et vos envies, même si tout n’est pas encore décidé."}
              </p>
            </article>

            <article>
              <span>{"02"}</span>

              <h3>{"Nous dessinons votre route."}</h3>

              <p>
                {"Une proposition avec des étapes et des prestations détaillées."}
              </p>
            </article>

            <article>
              <span>{"03"}</span>

              <h3>{"Nous affinons ensemble."}</h3>

              <p>
                {"Le bon rythme, les bonnes adresses et les ajustements qui comptent pour vous."}
              </p>
            </article>

            <article>
              <span>{"04"}</span>

              <h3>{"Vous partez accompagnés."}</h3>

              <p>
                {"Une organisation préparée et une équipe francophone présente pendant le voyage."}
              </p>
            </article>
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
            href="/creer-mon-voyage?envie=Votre%20voyage%20en%20Inde"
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