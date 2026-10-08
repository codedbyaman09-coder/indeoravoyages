export default function Footer() {
  return (
    <footer className="refined-footer">
      <div className="footer-columns">
        <div className="footer-story">
          <span className="footer-rule"></span>
          <h2>{"Votre passage vers l’Inde"}</h2>
          <p>
            {"Voyages sur mesure en Inde,"}
            <br />
            {"imaginés par une équipe locale"}
            <br />
            {"francophone."}
          </p>
          <a className="footer-brand" href="/">
            <img
              src="/indeora-logo.png"
              alt="Indeora Voyages · Voyage autrement"
              width="6276"
              height="2779"
              decoding="async"
            />
          </a>
          <nav className="footer-social" aria-label="Réseaux sociaux">
            <a
              href="https://www.facebook.com/media/set/?vanity=indeoravoyages&set=a.2006487319457629"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Indeora Voyages sur Facebook"
            >
              <img src="/brand-facebook.svg" alt="Facebook" width="24" height="24" loading="lazy" />
            </a>
            <a
              href="https://www.instagram.com/indeoravoyages/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Indeora Voyages sur Instagram"
            >
              <img src="/brand-instagram.svg" alt="Instagram" width="24" height="24" loading="lazy" />
            </a>
          </nav>
        </div>

        <nav aria-label="Voyages et destinations">
          <h3>{"Explorer"}</h3>
          <a href="/destinations">{"Nos destinations"}</a>
          <a href="/voyages">{"La collection"}</a>
          <a href="/inspirations">{"Inspirations & festivals"}</a>
          <a href="/voyage-sur-mesure">{"Voyage sur mesure"}</a>
          <a href="/yoga-ayurveda">{"Yoga & Ayurveda"}</a>
          <a href="/esprit-indeora">{"L’esprit Indeora"}</a>
        </nav>

        <nav aria-label="Agence et préparation">
          <h3>{"Préparer votre voyage"}</h3>
          <a href="/a-propos">{"Qui sommes-nous ?"}</a>
          <a href="/experiences">{"Notre façon de voyager"}</a>
          <a href="/conseils-pratiques">{"Conseils pratiques"}</a>
          <a href="/conditions-de-voyage">{"Conditions de voyage"}</a>
          <a href="/faq">{"Questions fréquentes"}</a>
          <a href="/plan-du-site">{"Toutes les pages"}</a>
        </nav>

        <div className="footer-contact">
          <h3>{"Parlons de votre projet"}</h3>
          <p>
            {"France & Inde"}
            <br />
            {"Des échanges en français,"}
            <br />
            {"une équipe sur le terrain."}
          </p>
          <a className="text-link" href="mailto:bonjour@indeoravoyages.com">
            {"ÉCRIRE À NOTRE ÉQUIPE"}
          </a>
          <a className="footer-email" href="mailto:bonjour@indeoravoyages.com">
            {"bonjour@indeoravoyages.com"}
          </a>
          <div className="footer-phones">
            <a href="https://wa.me/919351421959">
              {"Vishnu · Inde"}
              <br />
              <strong>{"+91 93514 21959"}</strong>
            </a>
            <a href="https://wa.me/33754376640">
              {"Xavier · France"}
              <br />
              <strong>{"+33 7 54 37 66 40"}</strong>
            </a>
            <a href="mailto:xavier@indeoravoyages.com">{"xavier@indeoravoyages.com"}</a>
          </div>
        </div>
      </div>

      <div className="recognition-row" aria-label="Organismes et programmes">
        <div className="recognition-logos">
          <img src="/logo-tids.png" alt="IATA TIDS" loading="lazy" width="180" height="180" decoding="async" />
          <img src="/logo-msme.png" alt="MSME" loading="lazy" width="180" height="180" decoding="async" />
          <img src="/logo-startup.png" alt="Startup India" loading="lazy" width="180" height="180" decoding="async" />
        </div>
        <a className="recognition-back-top" href="#page-top">{"Retour en haut"}</a>
      </div>

      <div className="footer-bottom">
        <div className="footer-meta">
          <p>{"© 2026 Indeora Voyages Private Limited · Tous droits réservés"}</p>
          <a href="https://www.indeoravoyages.com" target="_blank" rel="noopener noreferrer">{"indeoravoyages.com"}</a>
          <span>{"FR · Français"}</span>
        </div>
        <nav className="footer-legal-nav" aria-label="Informations et liens légaux">
          <a href="/plan-du-site">{"Plan du site"}</a>
          <a href="/conditions-de-voyage">{"Conditions de vente"}</a>
          <a href="/cookies">{"Cookies"}</a>
          <a href="/mentions-legales-cgu">{"Mentions légales & CGU"}</a>
          <button type="button" className="cookie-settings-link">{"Préférences cookies"}</button>
        </nav>
      </div>

      <details className="credits">
        <summary>{"Crédits photographiques"}</summary>
        <p>{"Portraits, visuels yoga et carte : repris du site Indeora Voyages fourni comme référence. Visuels illustratifs pour les séjours de bien-être."}</p>
        <p>
          {"Photographies additionnelles recadrées : Ladakh, "}
          <a href="https://commons.wikimedia.org/wiki/File:Thiksey_Monastery,_Ladakh,_India_(2011).jpg">{"Siddharthguj"}</a>
          {", "}
          <a href="https://creativecommons.org/licenses/by/3.0/">{"CC BY 3.0"}</a>
          {" ; Varanasi, "}
          <a href="https://commons.wikimedia.org/wiki/File:Varanasi_ghats_from_opposite_bank_of_Ganges.jpg">{"neverbutterfly"}</a>
          {", "}
          <a href="https://creativecommons.org/licenses/by/2.0/">{"CC BY 2.0"}</a>
          {" ; Holi, "}
          <a href="https://commons.wikimedia.org/wiki/File:Holi_festival%E2%80%94colors,_joy,_and_the_spirit_of_togetherness.jpg">{"Imghosh anjan"}</a>
          {", "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/">{"CC BY-SA 4.0"}</a>{"."}
        </p>
        <p>
          {"Visuels de référence extraits de la capture et de l’enregistrement fournis. Taj Mahal : "}
          <a href="https://commons.wikimedia.org/wiki/File:Taj_Mahal_from_Mehtab_Bagh_3.jpg">{"Rangan Datta Wiki"}</a>
          {", "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/">{"CC BY-SA 4.0"}</a>
          {". Jaipur : "}
          <a href="https://commons.wikimedia.org/wiki/File:Hawa_Mahal_east_facade_(14-07-2022).jpg">{"Chainwit."}</a>
          {", CC BY-SA 4.0. Kerala : "}
          <a href="https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_River,_India.jpg">{"Vyacheslav Argenberg"}</a>
          {", "}
          <a href="https://creativecommons.org/licenses/by/4.0/">{"CC BY 4.0"}</a>{". Cadrages adaptés."}
        </p>
      </details>
    </footer>
  );
}
