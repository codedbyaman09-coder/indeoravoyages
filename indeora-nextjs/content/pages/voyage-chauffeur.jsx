export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        {"Aller au contenu"}
      </a>

      <main id="main-content">
        <section className="page-hero">
          <img
            src="/guide-reference-opt-942.webp"
            alt="Prendre la route autrement."
            width="942"
            height="698"
            decoding="async"
            fetchPriority="high"
            srcSet="/guide-reference-opt-480.webp 480w, /guide-reference-opt-942.webp 942w"
            sizes="100vw"
          />

          <div>
            <p className="eyebrow">{"EXPÉRIENCES EN INDE"}</p>

            <h1>{"Prendre la route autrement."}</h1>

            <p>
              {"La liberté de s’arrêter, de prendre son temps et de relier les étapes avec un professionnel qui connaît le terrain."}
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
              {"La route devient "}
              <em>{"une partie du voyage."}</em>
            </h2>

            <img
              src="/guide-reference-opt-942.webp"
              alt="Découverte en Inde"
              loading="lazy"
              width="942"
              height="698"
              decoding="async"
              srcSet="/guide-reference-opt-480.webp 480w, /guide-reference-opt-942.webp 942w"
              sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
            />
          </div>

          <div>
            <article>
              <span>{"01"}</span>

              <h3>{"Les trajets pensés avec les étapes."}</h3>

              <p>
                {"L’itinéraire tient compte des distances, des pauses et des visites. Nous préférons un parcours cohérent à une succession de longues journées en voiture."}
              </p>
            </article>

            <article>
              <span>{"02"}</span>

              <h3>{"Des rôles bien définis."}</h3>

              <p>
                {"Le chauffeur assure les déplacements prévus. Les visites guidées et l’accompagnement francophone sont des prestations distinctes, détaillées au devis."}
              </p>
            </article>

            <article>
              <span>{"03"}</span>

              <h3>{"Un programme clair."}</h3>

              <p>
                {"Véhicule, transferts et journées à disposition figurent dans la proposition. Les demandes qui modifient le parcours sont discutées avec l’équipe avant de confirmer un ajustement."}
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
              href="/creer-mon-voyage?envie=voyage-chauffeur"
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