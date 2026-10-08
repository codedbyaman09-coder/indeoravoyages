export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        {"Aller au contenu"}
      </a>

      <main id="main-content">
        <section className="signature-hero">
          <img
            src="/rishikesh-source-opt-1200.webp"
            alt="Pratique du yoga face au Gange et au pont de Rishikesh"
            decoding="async"
            width="1200"
            height="600"
            fetchPriority="high"
            srcSet="/rishikesh-source-opt-480.webp 480w, /rishikesh-source-opt-960.webp 960w, /rishikesh-source-opt-1200.webp 1200w"
            sizes="100vw"
          />

          <div>
            <p className="eyebrow">{"YOGA & AYURVEDA EN INDE"}</p>

            <h1>
              {"Un souffle."}
              <br />
              <em>{"Une autre présence."}</em>
            </h1>

            <p>
              {"Revenir aux sources d’une tradition vivante, dans un voyage qui laisse sa place à la pratique, à la découverte et au repos."}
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

        <nav className="chapter-tabs" aria-label="Yoga et Ayurveda">
          <a href="#traditions">{"Les traditions"}</a>
          <a href="#pratique">{"La pratique"}</a>
          <a href="#destinations-yoga">{"Les destinations"}</a>
          <a href="#choisir">{"Choisir votre séjour"}</a>
        </nav>

        <div id="traditions">
          <section className="story-row ">
            <div className="story-photo">
              <img
                src="/yoga-original.png"
                alt="Deux traditions.  Des chemins complémentaires. "
                loading="lazy"
                width="1536"
                height="1024"
                decoding="async"
              />
            </div>

            <div className="story-copy">
              <p className="eyebrow">
                {"L’INDE, SOURCE DU YOGA ET DE L’AYURVEDA"}
              </p>

              <h2>
                {"Deux traditions. "}
                <em>{"Des chemins complémentaires."}</em>
              </h2>

              <p>
                {"Le yoga associe les postures à la respiration, à la méditation et à une réflexion sur la manière de vivre. En Inde, ses traditions se rencontrent dans des écoles, des lieux de pratique et des enseignements très différents."}
              </p>

              <p>
                {"L’Ayurveda est une tradition indienne de santé. Un séjour centré sur cette pratique doit être encadré par des professionnels qualifiés ; il ne remplace pas un suivi médical. Nous distinguons un voyage de bien-être d’un programme de soins."}
              </p>

              <p>
                {"Nous construisons votre séjour autour de vos attentes : découvrir, pratiquer régulièrement ou associer le yoga à un voyage culturel."}
              </p>
            </div>
          </section>
        </div>

        <section id="pratique" className="practice-band">
          <div>
            <p className="eyebrow">{"UNE TRADITION VIVANTE"}</p>

            <h2>
              {"Plus qu’une posture. "}
              <em>{"Une façon d’habiter le temps."}</em>
            </h2>
          </div>

          <div>
            <article>
              <h3>{"Respirer & méditer"}</h3>

              <p>
                {"Un temps de pratique adapté au niveau et au programme des enseignants retenus."}
              </p>
            </article>

            <article>
              <h3>{"Découvrir une approche"}</h3>

              <p>
                {"Hatha, Ashtanga ou une autre tradition : nous précisons la pratique, la langue et l’encadrement avant réservation."}
              </p>
            </article>

            <article>
              <h3>{"Garder du temps libre"}</h3>

              <p>
                {"Repos, promenade et découverte culturelle trouvent leur place entre les séances."}
              </p>
            </article>
          </div>
        </section>

        <section id="destinations-yoga" className="yoga-destinations">
          <p className="eyebrow">{"TROIS ATMOSPHÈRES"}</p>

          <h2>
            {"Où retrouver "}
            <em>{"votre rythme ?"}</em>
          </h2>

          <div>
            <a href="/kerala-bien-etre">
              <img
                src="/kerala-original-opt-770.webp"
                alt="Pratique de yoga au bord de l’eau"
                loading="lazy"
                width="770"
                height="700"
                decoding="async"
                srcSet="/kerala-original-opt-480.webp 480w, /kerala-original-opt-770.webp 770w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <h3>{"Le Kerala"}</h3>

              <p>
                {"Nature, repos et programmes de bien-être à choisir avec des professionnels."}
              </p>

              <span className="text-link">
                {"Le Kerala, autrement"}
              </span>
            </a>

            <a href="/sources-gange">
              <img
                src="/rishikesh-source-opt-960.webp"
                alt="Pratique du yoga face au Gange et au pont de Rishikesh"
                loading="lazy"
                decoding="async"
                width="1200"
                height="600"
                srcSet="/rishikesh-source-opt-480.webp 480w, /rishikesh-source-opt-960.webp 960w, /rishikesh-source-opt-1200.webp 1200w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <h3>{"Rishikesh"}</h3>

              <p>
                {"Le Gange, les écoles et une découverte des traditions du yoga."}
              </p>

              <span className="text-link">{"Au bord du Gange"}</span>
            </a>

            <a href="/karnataka">
              <img
                src="/artisan-reference-opt-946.webp"
                alt="Un savoir-faire indien"
                loading="lazy"
                width="946"
                height="570"
                decoding="async"
                srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"
                sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
              />

              <h3>{"Mysore & le Karnataka"}</h3>

              <p>
                {"Associer pratique, culture et voyage, selon les enseignants disponibles."}
              </p>

              <span className="text-link">
                {"Découvrir le Karnataka"}
              </span>
            </a>
          </div>
        </section>

        <section id="choisir" className="page-text section">
          <h2>
            {"Un séjour juste "}
            <em>{"pour vous."}</em>
          </h2>

          <div>
            <p>
              {"Dites-nous votre niveau, la durée envisagée et la place que vous souhaitez donner à la pratique. Nous vérifions le programme des enseignants, les langues proposées et les conditions de séjour."}
            </p>

            <p>
              {"Les prestations de bien-être, les éventuelles consultations et les activités incluses sont détaillées avant confirmation. Pour toute question liée à la santé ou à l’altitude, consultez un professionnel de santé."}
            </p>

            <p>
              {"Une retraite peut se vivre seule ou s’intégrer à un circuit. Nous veillons à ce que les transports et les visites ne viennent pas surcharger les journées de pratique."}
            </p>
          </div>
        </section>

        <section className="signature-cta">
          <div>
            <p className="eyebrow">{"VOTRE HISTOIRE RESTE À ÉCRIRE"}</p>

            <h2>
              {"Une envie d’Inde ? "}
              <em>{"Parlons-en."}</em>
            </h2>
          </div>

          <div>
            <p>
              {"Partagez vos dates, vos envies et votre façon de voyager. Nous imaginons votre parcours ensemble, en français."}
            </p>

            <a className="button gold" href="/creer-mon-voyage">
              {"Créons votre voyage"}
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