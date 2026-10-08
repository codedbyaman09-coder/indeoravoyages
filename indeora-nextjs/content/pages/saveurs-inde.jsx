export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        {"Aller au contenu"}
      </a>

      <main id="main-content">
        <section className="page-hero">
          <img
            src="/artisan-reference-opt-946.webp"
            alt="Se laisser guider par les saveurs."
            width="946"
            height="570"
            decoding="async"
            fetchPriority="high"
            srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"
            sizes="100vw"
          />

          <div>
            <p className="eyebrow">{"EXPÉRIENCES EN INDE"}</p>

            <h1>{"Se laisser guider par les saveurs."}</h1>

            <p>
              {"Un marché, une recette et le temps de parler de ce qui se partage à table. La cuisine devient une porte d’entrée dans une région."}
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
              {"Un pays se raconte "}
              <em>{"aussi à table."}</em>
            </h2>

            <img
              src="/artisan-reference-opt-946.webp"
              alt="Découverte en Inde"
              loading="lazy"
              width="946"
              height="570"
              decoding="async"
              srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"
              sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
            />
          </div>

          <div>
            <article>
              <span>{"01"}</span>

              <h3>{"Commencer par un marché."}</h3>

              <p>
                {"Les ingrédients, les étals et les habitudes donnent du contexte à une cuisine. Une visite se prépare avec un interlocuteur qui connaît le lieu et les horaires adaptés."}
              </p>
            </article>

            <article>
              <span>{"02"}</span>

              <h3>{"Partager une recette."}</h3>

              <p>
                {"Un cours de cuisine ou un repas peut prolonger la découverte. Les échanges, la participation et le menu sont discutés avec le prestataire."}
              </p>
            </article>

            <article>
              <span>{"03"}</span>

              <h3>{"Votre manière de manger."}</h3>

              <p>
                {"Nous tenons compte de vos préférences et transmettons les restrictions indiquées. Les possibilités dépendent des établissements et doivent être confirmées, particulièrement en cas d’allergie."}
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
              href="/creer-mon-voyage?envie=saveurs-inde"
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