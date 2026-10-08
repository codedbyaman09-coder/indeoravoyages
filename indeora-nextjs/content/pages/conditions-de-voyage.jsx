
export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>

      <main id="main-content">
        <div className="breadcrumbs">
          <a href="/">Accueil</a>
          <span>/</span>
          <span>Conditions de voyage</span>
        </div>

        <section className="page-opening section">
          <p className="eyebrow">LA PRÉPARATION DE VOTRE VOYAGE</p>

          <h1>
            Un projet clair.
            <br />
            <em>Des détails partagés.</em>
          </h1>

          <p>
            Cette page présente le déroulement de la réservation.
            Les conditions contractuelles propres à votre voyage vous
            seront communiquées avec votre proposition.
          </p>
        </section>

        <nav className="reading-index" aria-label="Sommaire de cette page">
          <span>Dans cette page</span>

          <a href="#lecture-1">01 · Votre proposition.</a>
          <a href="#lecture-2">02 · Avant confirmation.</a>
          <a href="#lecture-3">03 · Les documents du voyage.</a>
          <a href="#lecture-4">Une question sur votre dossier ?</a>
        </nav>

        <section className="page-text section" id="lecture-1">
          <h2>01 · Votre proposition.</h2>

          <div>
            <p>
              Nous préparons un programme et un devis sur la base de vos
              dates, du nombre de voyageurs et des prestations souhaitées.
              La proposition précise les inclusions, les exclusions et
              les disponibilités à confirmer.
            </p>

            <p>
              Un itinéraire affiché sur le site ne constitue pas une
              réservation ni une garantie de disponibilité.
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-2">
          <h2>02 · Avant confirmation.</h2>

          <div>
            <p>
              Vérifiez les noms des voyageurs, les dates, les horaires,
              les chambres, les repas et les prestations. Partagez vos
              questions et vos besoins avant de valider.
            </p>

            <p>
              Les modalités de paiement, de modification et d’annulation
              applicables doivent être précisées dans les documents de
              votre réservation. Demandez ces informations avant tout
              engagement.
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-3">
          <h2>03 · Les documents du voyage.</h2>

          <div>
            <p>
              Le programme confirmé, les informations pratiques et les
              coordonnées utiles vous sont transmis selon l’organisation
              du séjour. Les passeports, visas et assurances restent
              à vérifier pour chaque voyageur.
            </p>

            <p>
              En cas de changement de vol ou de besoin particulier,
              prévenez l’équipe afin d’étudier les adaptations possibles.
            </p>
          </div>
        </section>

        <section className="page-text section" id="lecture-4">
          <h2>Une question sur votre dossier ?</h2>

          <div>
            <p>
              Pour obtenir les conditions de vente et les modalités
              applicables à votre projet, écrivez à l’équipe en
              précisant votre voyage.
            </p>

            <a
              className="button gold"
              href="mailto:bonjour@indeoravoyages.com?subject=Conditions%20de%20vente%20de%20mon%20voyage"
            >
              DEMANDER LES DOCUMENTS
            </a>
          </div>
        </section>

        <section
          className="why-indeora section"
          aria-label="Pourquoi voyager avec Indeora"
        >
          <div className="why-heading">
            <div>
              <p className="eyebrow">L’ATTENTION INDEORA</p>

              <h2>
                Pourquoi voyager <em>avec Indeora ?</em>
              </h2>
            </div>

            <a className="text-link" href="/a-propos">
              Rencontrer notre équipe →
            </a>
          </div>

          <div className="why-grid">
            <article>
              <span
                className="why-illustration why-illustration-1"
                aria-hidden="true"
              ></span>

              <h3>Experts locaux</h3>

              <p>
                Nos spécialistes du voyage connaissent l’Inde sur le
                bout des doigts et conçoivent des itinéraires fondés
                sur des expériences authentiques.
              </p>
            </article>

            <article>
              <span
                className="why-illustration why-illustration-2"
                aria-hidden="true"
              ></span>

              <h3>Voyages sur mesure</h3>

              <p>
                Chaque itinéraire est conçu autour de vos centres
                d’intérêt, de votre style de voyage et de votre rythme.
              </p>
            </article>

            <article>
              <span
                className="why-illustration why-illustration-3"
                aria-hidden="true"
              ></span>

              <h3>Guides privés</h3>

              <p>
                Profitez de visites enrichissantes avec des guides
                expérimentés, anglophones et francophones.
              </p>
            </article>

            <article>
              <span
                className="why-illustration why-illustration-4"
                aria-hidden="true"
              ></span>

              <h3>Assistance voyage 24h/24 et 7j/7</h3>

              <p>
                Notre équipe est disponible à tout moment durant
                votre voyage pour vous garantir une expérience
                fluide et sans souci.
              </p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
