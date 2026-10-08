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
            alt="L’Inde, de main en main."
            width="946"
            height="570"
            decoding="async"
            fetchPriority="high"
            srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"
            sizes="100vw"
          />

          <div>
            <p className="eyebrow">{"EXPÉRIENCES EN INDE"}</p>

            <h1>{"L’Inde, de main en main."}</h1>

            <p>
              {"Un tissu imprimé au tampon, une pièce façonnée, un savoir-faire transmis : découvrir l’Inde en regardant ceux qui la créent."}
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
              {"La matière. "}
              <em>{"Le geste. La rencontre."}</em>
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

              <h3>{"Voir le travail se faire."}</h3>

              <p>
                {"Le temps d’observer un artisan apporte un autre regard sur un objet. Nous cherchons des visites où les gestes, les outils et la transmission peuvent être expliqués."}
              </p>
            </article>

            <article>
              <span>{"02"}</span>

              <h3>{"De l’atelier à la région."}</h3>

              <p>
                {"Une rencontre textile peut trouver sa place au Rajasthan, d’autres savoir-faire au fil des étapes du Sud. Le programme dépend du parcours et des ateliers disponibles."}
              </p>
            </article>

            <article>
              <span>{"03"}</span>

              <h3>{"Participer lorsque cela est possible."}</h3>

              <p>
                {"Démonstration et atelier participatif ne sont pas la même prestation. Nous précisons la durée, la langue et le niveau de participation avant de confirmer l’expérience."}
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
              href="/creer-mon-voyage?envie=rencontres-artisans"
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