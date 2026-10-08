export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>

      <main id="main-content">
        <section className="signature-hero">
          <img
            src="/indeora-values-original-opt-1200.webp"
            alt="Photographie du site Indeora : les temples sculptés d’Ellora"
            decoding="async"
            width="1200"
            height="900"
            fetchPriority="high"
            srcSet="/indeora-values-original-opt-480.webp 480w, /indeora-values-original-opt-960.webp 960w, /indeora-values-original-opt-1200.webp 1200w"
            sizes="100vw"
          />

          <div>
            <p className="eyebrow">L’ESPRIT INDEORA</p>

            <h1>
              Voyager moins vite.
              <br />
              <em>Ressentir davantage.</em>
            </h1>

            <p>
              Une Inde humaine, vivante et sensible. Notre façon de voyager
              commence par l’attention que l’on porte aux lieux et à ceux qui
              les habitent.
            </p>
          </div>
        </section>

        <section className="postage-strip" aria-label="Notre signature">
          <div className="postage-copy">
            <p className="eyebrow">VOYAGER AUTREMENT</p>

            <h2>L’Inde commence là où les itinéraires s’arrêtent.</h2>

            <p>
              Des voyages sur mesure, loin des circuits standardisés, pour
              découvrir une Inde authentique, vivante et profondément humaine.
            </p>
          </div>

          <div
            className="postage-seal original-indeora-stamp"
            aria-hidden="true"
          />
        </section>

        <nav className="reading-index" aria-label="Sommaire de cette page">
          <span>Dans cette page</span>
          <a href="#lecture-1">Le temps retrouve sa place.</a>
          <a href="#lecture-2">Là où les histoires commencent.</a>
          <a href="#lecture-3">L’exception dans les détails.</a>
          <a href="#lecture-4">
            Se laisser surprendre. Se sentir accompagné.
          </a>
        </nav>

        <section className="story-row " id="lecture-1">
          <div className="story-photo">
            <img
              src="/south-reference-opt-942.webp"
              alt="Le temps retrouve  sa place. "
              loading="lazy"
              width="942"
              height="576"
              decoding="async"
              srcSet="/south-reference-opt-480.webp 480w, /south-reference-opt-942.webp 942w"
              sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
            />
          </div>

          <div className="story-copy">
            <p className="eyebrow">NOTRE PHILOSOPHIE</p>

            <h2>
              {"Le temps retrouve "}
              <em>sa place.</em>
            </h2>

            <p>
              Nous croyons qu’un beau voyage ne se résume pas à une liste de
              lieux visités. Une conversation, un atelier ou un paysage peuvent
              laisser une empreinte plus profonde qu’une journée trop remplie.
            </p>

            <p>
              Nous accordons les trajets, les découvertes et les pauses à votre
              rythme. Le programme donne un fil conducteur, sans retirer au
              voyage sa part de curiosité.
            </p>
          </div>
        </section>

        <section className="story-row reverse" id="lecture-2">
          <div className="story-photo">
            <img
              src="/artisan-reference-opt-946.webp"
              alt="Là où les histoires  commencent. "
              loading="lazy"
              width="946"
              height="570"
              decoding="async"
              srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"
              sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
            />
          </div>

          <div className="story-copy">
            <p className="eyebrow">LES RENCONTRES</p>

            <h2>
              {"Là où les histoires "}
              <em>commencent.</em>
            </h2>

            <p>
              Les traditions se transmettent dans les ateliers, les maisons et
              les lieux de pratique. Nous cherchons des découvertes qui
              permettent de comprendre ce que l’on regarde.
            </p>

            <p>
              Une rencontre n’est pas une scène que l’on impose. Elle se prépare
              avec les interlocuteurs locaux, en respectant leurs disponibilités
              et leurs habitudes.
            </p>

            <a className="text-link" href="/rencontres-artisans">
              Découvrir les savoir-faire
            </a>
          </div>
        </section>

        <section className="story-row " id="lecture-3">
          <div className="story-photo">
            <img
              src="/jaipur-opt-960.webp"
              alt="L’exception  dans les détails. "
              loading="lazy"
              width="4032"
              height="3024"
              decoding="async"
              srcSet="/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"
              sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
            />
          </div>

          <div className="story-copy">
            <p className="eyebrow">LE CONFORT ET LE CARACTÈRE</p>

            <h2>
              {"L’exception "}
              <em>dans les détails.</em>
            </h2>

            <p>
              Un hébergement bien placé, un accueil attentif et une journée qui
              respire : les détails rendent l’expérience plus fluide. Le confort
              se choisit selon votre manière de voyager.
            </p>

            <p>
              Nous présentons les adresses et les prestations retenues avant
              réservation. Une maison patrimoniale, un hôtel contemporain ou une
              halte au bord de l’eau racontent chacun une autre Inde.
            </p>

            <a className="text-link" href="/hebergements-charme">
              Choisir les adresses
            </a>
          </div>
        </section>

        <section className="story-row reverse" id="lecture-4">
          <div className="story-photo">
            <img
              src="/guide-reference-opt-942.webp"
              alt="Se laisser surprendre.  Se sentir accompagné. "
              loading="lazy"
              width="942"
              height="698"
              decoding="async"
              srcSet="/guide-reference-opt-480.webp 480w, /guide-reference-opt-942.webp 942w"
              sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
            />
          </div>

          <div className="story-copy">
            <p className="eyebrow">VOTRE LIBERTÉ</p>

            <h2>
              {"Se laisser surprendre. "}
              <em>Se sentir accompagné.</em>
            </h2>

            <p>
              Un chauffeur privé, des guides pour les étapes choisies et une
              équipe francophone sur place : nous préparons l’organisation pour
              vous permettre de vivre le voyage sereinement.
            </p>

            <p>
              La préparation reste une conversation. Nous discutons de vos
              attentes, des contraintes et des choix qui comptent pour vous
              avant de confirmer votre parcours.
            </p>

            <a className="text-link" href="/voyage-sur-mesure">
              Notre façon de créer votre voyage
            </a>
          </div>
        </section>

        <section className="signature-cta">
          <div>
            <p className="eyebrow">VOTRE HISTOIRE RESTE À ÉCRIRE</p>

            <h2>
              {"Une envie d’Inde ? "}
              <em>Parlons-en.</em>
            </h2>
          </div>

          <div>
            <p>
              Partagez vos dates, vos envies et votre façon de voyager. Nous
              imaginons votre parcours ensemble, en français.
            </p>

            <a className="button gold" href="/creer-mon-voyage">
              Créons votre voyage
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
                {"Pourquoi voyager "}
                <em>avec Indeora ?</em>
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
              />

              <h3>Experts locaux</h3>

              <p>
                Nos spécialistes du voyage connaissent l’Inde sur le bout des
                doigts et conçoivent des itinéraires fondés sur des expériences
                authentiques.
              </p>
            </article>

            <article>
              <span
                className="why-illustration why-illustration-2"
                aria-hidden="true"
              />

              <h3>Voyages sur mesure</h3>

              <p>
                Chaque itinéraire est conçu autour de vos centres d’intérêt, de
                votre style de voyage et de votre rythme.
              </p>
            </article>

            <article>
              <span
                className="why-illustration why-illustration-3"
                aria-hidden="true"
              />

              <h3>Guides privés</h3>

              <p>
                Profitez de visites enrichissantes avec des guides expérimentés,
                anglophones et francophones.
              </p>
            </article>

            <article>
              <span
                className="why-illustration why-illustration-4"
                aria-hidden="true"
              />

              <h3>Assistance voyage 24h/24 et 7j/7</h3>

              <p>
                Notre équipe est disponible à tout moment durant votre voyage
                pour vous garantir une expérience fluide et sans souci.
              </p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}