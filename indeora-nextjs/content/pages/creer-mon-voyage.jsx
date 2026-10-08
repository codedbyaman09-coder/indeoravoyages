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
            <span>Créer mon voyage</span>
          </nav>

          <img
            src="/kerala-opt-1600.webp"
            alt="Palmiers et canaux des backwaters du Kerala"
            width="4032"
            height="2688"
            decoding="async"
            fetchPriority="high"
            srcSet="/kerala-opt-480.webp 480w, /kerala-opt-960.webp 960w, /kerala-opt-1600.webp 1600w"
            sizes="100vw"
          />

          <div className="hero-page-copy">
            <p className="eyebrow">
              VOTRE VOYAGE COMMENCE PAR UN ÉCHANGE
            </p>

            <h1>
              Et si l’Inde devenait
              <br />
              <em>votre histoire ?</em>
            </h1>

            <p>
              Une idée précise ou une simple envie d’Inde : parlons de ce qui
              vous appelle. Notre équipe vous accompagne en français, depuis
              la France et depuis l’Inde.
            </p>
          </div>

          <figcaption className="page-hero-caption">
            LE DÉBUT D’UNE HISTOIRE
          </figcaption>
        </section>

        <section
          className="direct-contacts section"
          aria-label="Vos interlocuteurs"
          id="lecture-1"
        >
          <article>
            <div className="contact-initial" aria-hidden="true">
              VS
            </div>

            <div>
              <p className="eyebrow">
                EN INDE · BIKANER, RAJASTHAN
              </p>

              <h2>Vishnu Swami</h2>

              <p>
                Votre parcours, les rencontres et le regard du terrain.
              </p>

              <a
                className="contact-number"
                href="https://wa.me/919351421959"
              >
                +91 93514 21959
              </a>

              <a href="mailto:bonjour@indeoravoyages.com">
                bonjour@indeoravoyages.com
              </a>

              <a
                className="text-link"
                href="https://wa.me/919351421959"
                target="_blank"
                rel="noopener"
              >
                Écrire sur WhatsApp →
              </a>
            </div>
          </article>

          <article>
            <div className="contact-initial" aria-hidden="true">
              X
            </div>

            <div>
              <p className="eyebrow">
                EN FRANCE · RELATION VOYAGEURS
              </p>

              <h2>Xavier</h2>

              <p>
                Un échange en français pour préparer votre voyage.
              </p>

              <a
                className="contact-number"
                href="https://wa.me/33754376640"
              >
                +33 7 54 37 66 40
              </a>

              <a href="mailto:xavier@indeoravoyages.com">
                xavier@indeoravoyages.com
              </a>
            </div>
          </article>
        </section>

        <section className="enquiry-layout section" id="lecture-2">
          <aside>
            <h2>Parlons de votre projet de voyage.</h2>

            <p>
              Vous n’avez pas besoin d’avoir tout décidé. Une période,
              quelques lieux ou une façon de voyager suffisent pour
              commencer.
            </p>

            <p>
              Vishnu et l’équipe Indeora vous accompagnent en français pour
              construire la suite.
            </p>

            <a
              className="text-link"
              href="mailto:bonjour@indeoravoyages.com"
            >
              ÉCRIRE DIRECTEMENT
            </a>

            <ol className="contact-steps">
              <li>
                <span>01</span>

                <div>
                  <h3>Vous partagez vos envies.</h3>
                  <p>
                    Dates, lieux, rythme, budget : quelques repères
                    suffisent pour commencer.
                  </p>
                </div>
              </li>

              <li>
                <span>02</span>

                <div>
                  <h3>Nous imaginons le parcours.</h3>
                  <p>
                    Un itinéraire cohérent, discuté avec vous et ajusté à
                    vos préférences.
                  </p>
                </div>
              </li>

              <li>
                <span>03</span>

                <div>
                  <h3>Nous précisons les détails.</h3>
                  <p>
                    Hébergements, accompagnement et prestations figurent
                    dans votre proposition.
                  </p>
                </div>
              </li>
            </ol>
          </aside>

          <form id="enquiry-form">
            <div className="form-heading">
              <p className="eyebrow">
                VOTRE PROJET, EN QUELQUES MOTS
              </p>

              <h2>Dessinons le début.</h2>

              <p>
                Ce formulaire prépare un e-mail pour l’interlocuteur choisi.
                Vous le relisez dans votre messagerie avant de l’envoyer.
              </p>
            </div>

            <div className="form-row">
              <label>
                Votre nom
                <input
                  name="name"
                  autoComplete="name"
                  required
                />
              </label>

              <label>
                Votre adresse e-mail
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
            </div>

            <div className="form-row">
              <label>
                Votre téléphone
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Facultatif · avec indicatif du pays"
                />
              </label>

              <label>
                Votre interlocuteur
                <select name="contact" defaultValue="Vishnu · Inde">
                  <option>Vishnu · Inde</option>
                  <option>Xavier · France</option>
                  <option>Je souhaite vos conseils</option>
                </select>
              </label>
            </div>

            <div className="form-row">
              <label>
                La région qui vous attire
                <select
                  name="destination"
                  defaultValue="Je souhaite vos conseils"
                >
                  <option>Je souhaite vos conseils</option>
                  <option>Rajasthan / Inde du Nord</option>
                  <option>Tamil Nadu / Kerala / Inde du Sud</option>
                  <option>Himalaya & Ladakh</option>
                  <option>Gange & spiritualité</option>
                  <option>Yoga & Ayurveda</option>
                </select>
              </label>

              <label>
                Nombre de voyageurs
                <input
                  name="travelers"
                  type="number"
                  min="1"
                  max="100"
                  defaultValue="2"
                  required
                />
              </label>
            </div>

            <div className="form-row">
              <label>
                Dates ou période envisagées
                <input
                  name="dates"
                  placeholder="Par exemple : février, deux semaines"
                />
              </label>

              <label>
                Budget indicatif par personne
                <input
                  name="budget"
                  placeholder="Facultatif · hors vols internationaux"
                />
              </label>
            </div>

            <label>
              Vos envies
              <textarea
                name="wishes"
                rows={6}
                placeholder="Ce que vous aimez, les lieux dont vous rêvez, votre rythme…"
                required
              />
            </label>

            <button className="button gold" type="submit">
              PRÉPARER MON MESSAGE
            </button>

            <p className="form-note">
              Le message s’ouvrira dans votre messagerie. Il sera envoyé
              uniquement lorsque vous choisirez de l’envoyer.
            </p>

            <div id="email-fallback" hidden>
              <p>
                Votre message est prêt. Vous pouvez aussi le copier et
                l’envoyer à bonjour@indeoravoyages.com.
              </p>

              <textarea
                id="prepared-message"
                rows={8}
                readOnly
                aria-label="Message préparé"
              />

              <button
                className="text-link"
                id="copy-message"
                type="button"
              >
                COPIER LE MESSAGE
              </button>

              <span id="copy-status" role="status" />
            </div>
          </form>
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
              />

              <h3>Experts locaux</h3>

              <p>
                Nos spécialistes du voyage connaissent l’Inde sur le bout
                des doigts et conçoivent des itinéraires fondés sur des
                expériences authentiques.
              </p>
            </article>

            <article>
              <span
                className="why-illustration why-illustration-2"
                aria-hidden="true"
              />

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
              />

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
              />

              <h3>Assistance voyage 24h/24 et 7j/7</h3>

              <p>
                Notre équipe est disponible à tout moment durant votre
                voyage pour vous garantir une expérience fluide et sans
                souci.
              </p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}