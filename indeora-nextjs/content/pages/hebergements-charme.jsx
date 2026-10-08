export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        {"Aller au contenu"}
      </a>

      <main id="main-content">
        <section className="page-hero">
          <img
            src="/jaipur-opt-1600.webp"
            alt="Dormir dans une histoire."
            width="4032"
            height="3024"
            decoding="async"
            fetchPriority="high"
            srcSet="/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"
            sizes="100vw"
          />

          <div>
            <p className="eyebrow">{"EXPÉRIENCES EN INDE"}</p>

            <h1>{"Dormir dans une histoire."}</h1>

            <p>
              {"Une adresse ne se résume pas à une catégorie. Son atmosphère, son emplacement et la qualité de l’accueil comptent autant que sa décoration."}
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

        <section className="experience-story" id="lecture-1">
          <div>
            <p className="eyebrow">{"L’EXPÉRIENCE SE PRÉPARE"}</p>

            <h2>
              {"Une nuit. "}
              <em>{"Un lieu à habiter."}</em>
            </h2>

            <img
              src="/jaipur-opt-960.webp"
              alt="Découverte en Inde"
              loading="lazy"
              width="4032"
              height="3024"
              decoding="async"
              srcSet="/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"
              sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
            />
          </div>

          <div>
            <article>
              <span>{"01"}</span>

              <h3>{"Une atmosphère avant une étiquette."}</h3>

              <p>
                {"Architecture, emplacement et accueil composent le caractère d’une adresse. Nous discutons de ce qui vous plaît avant de proposer des établissements."}
              </p>
            </article>

            <article>
              <span>{"02"}</span>

              <h3>{"Patrimoine et confort."}</h3>

              <p>
                {"Une maison ancienne peut présenter une organisation différente d’un hôtel contemporain. Les chambres, les équipements et les prestations retenues sont précisés avant validation."}
              </p>
            </article>

            <article>
              <span>{"03"}</span>

              <h3>{"La bonne halte dans le parcours."}</h3>

              <p>
                {"Une adresse isolée apporte du calme, un hébergement en ville facilite les découvertes. Nous cherchons le bon choix selon les visites et les distances de la journée."}
              </p>
            </article>
          </div>
        </section>

        <section className="signature-cta">
          <div>
            <p className="eyebrow">{"VOTRE FAÇON DE VIVRE L’INDE"}</p>

            <h2>
              {"Une expérience. "}
              <em>{"Votre voyage."}</em>
            </h2>
          </div>

          <div>
            <p>
              {"Nous intégrons ces découvertes à un parcours réaliste, avec les disponibilités et les prestations confirmées avant réservation."}
            </p>

            <a
              className="button gold"
              href="/creer-mon-voyage?envie=hebergements-charme"
            >
              {"Imaginer cette expérience"}
            </a>
          </div>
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