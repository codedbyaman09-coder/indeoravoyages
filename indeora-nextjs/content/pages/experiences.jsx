export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>

      <main id="main-content">
        <section className="page-hero">
          <nav className="hero-breadcrumbs" aria-label="Fil d’Ariane">
            <a href="/">Accueil</a>
            <span>/</span>
            <span>Expériences en Inde — rencontres, saveurs et nature</span>
          </nav>

          <img
            src="/artisan-reference-opt-946.webp"
            alt="Les moments  qui restent. "
            width="946"
            height="570"
            decoding="async"
            fetchPriority="high"
            srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"
            sizes="100vw"
          />

          <div>
            <p className="eyebrow">EXPÉRIENCES EN INDE</p>

            <h1>
              Les moments
              <br />
              <em>qui restent.</em>
            </h1>

            <p>
              Un voyage se raconte souvent à travers ses détails. Voici quelques
              façons de rencontrer l’Inde, à construire avec vous.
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

        <section className="section">
          <div className="page-cards">
            <a className="page-card" href="/rencontres-artisans">
              <img
                src="/artisan-reference-opt-946.webp"
                alt="L’Inde, de main en main."
                loading="lazy"
                width="946"
                height="570"
                decoding="async"
                srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <div>
                <p className="eyebrow">
                  Rencontres avec les artisans en Inde
                </p>

                <h3>L’Inde, de main en main.</h3>

                <p>
                  Un tissu imprimé au tampon, une pièce façonnée, un savoir-faire
                  transmis : découvrir l’Inde en regardant ceux qui la créent.
                </p>

                <span className="text-link">Découvrir ce voyage</span>
              </div>
            </a>

            <a className="page-card" href="/saveurs-inde">
              <img
                src="/artisan-reference-opt-946.webp"
                alt="Se laisser guider par les saveurs."
                loading="lazy"
                width="946"
                height="570"
                decoding="async"
                srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <div>
                <p className="eyebrow">Cuisine et découvertes en Inde</p>

                <h3>Se laisser guider par les saveurs.</h3>

                <p>
                  Un marché, une recette et le temps de parler de ce qui se
                  partage à table. La cuisine devient une porte d’entrée dans
                  une région.
                </p>

                <span className="text-link">Découvrir ce voyage</span>
              </div>
            </a>

            <a className="page-card" href="/hebergements-charme">
              <img
                src="/jaipur-opt-960.webp"
                alt="Dormir dans une histoire."
                loading="lazy"
                width="4032"
                height="3024"
                decoding="async"
                srcSet="/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <div>
                <p className="eyebrow">Hôtels de charme en Inde</p>

                <h3>Dormir dans une histoire.</h3>

                <p>
                  Une adresse ne se résume pas à une catégorie. Son atmosphère,
                  son emplacement et la qualité de l’accueil comptent autant
                  que sa décoration.
                </p>

                <span className="text-link">Découvrir ce voyage</span>
              </div>
            </a>

            <a className="page-card" href="/voyage-chauffeur">
              <img
                src="/guide-reference-opt-942.webp"
                alt="Prendre la route autrement."
                loading="lazy"
                width="942"
                height="698"
                decoding="async"
                srcSet="/guide-reference-opt-480.webp 480w, /guide-reference-opt-942.webp 942w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <div>
                <p className="eyebrow">
                  Voyage en Inde avec chauffeur privé
                </p>

                <h3>Prendre la route autrement.</h3>

                <p>
                  La liberté de s’arrêter, de prendre son temps et de relier
                  les étapes avec un professionnel qui connaît le terrain.
                </p>

                <span className="text-link">Découvrir ce voyage</span>
              </div>
            </a>

            <a className="page-card" href="/safaris-inde">
              <img
                src="/kerala-opt-960.webp"
                alt="Une Inde plus sauvage."
                loading="lazy"
                width="4032"
                height="2688"
                decoding="async"
                srcSet="/kerala-opt-480.webp 480w, /kerala-opt-960.webp 960w, /kerala-opt-1600.webp 1600w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <div>
                <p className="eyebrow">
                  Safaris et voyages nature en Inde
                </p>

                <h3>Une Inde plus sauvage.</h3>

                <p>
                  Observer un paysage vivant : les animaux, les oiseaux, la
                  lumière et les traces laissées dans la forêt.
                </p>

                <span className="text-link">Découvrir ce voyage</span>
              </div>
            </a>
          </div>
        </section>

        <section className="page-cta section">
          <p className="eyebrow">LA SUITE S’ÉCRIT AVEC VOUS</p>

          <h2>Et si nous en parlions ?</h2>

          <p>
            Un premier échange en français pour imaginer les étapes, les
            rencontres et le rythme qui vous ressemblent.
          </p>

          <a
            className="button gold"
            href="/creer-mon-voyage?envie=Votre%20voyage%20en%20Inde"
          >
            Créons votre voyage
          </a>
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
                Chaque itinéraire est conçu autour de vos centres d’intérêt,
                de votre style de voyage et de votre rythme.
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