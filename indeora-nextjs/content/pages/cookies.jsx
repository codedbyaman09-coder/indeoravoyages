export default function Content() {
  return (
    <main id="main-content" className="legal-page">
      <div className="legal-intro">
        <p className="eyebrow">VOTRE NAVIGATION</p>
        <h1>Cookies et préférences</h1>
        <p>
          Une information simple sur ce qui est mémorisé sur votre appareil.
        </p>
      </div>

      <div className="legal-body">
        <section id="choix">
          <h2>Choisir et changer d’avis</h2>
          <p>
            Vous pouvez accepter, refuser ou personnaliser les catégories
            facultatives. Le refus ne vous empêche pas de consulter les
            destinations ou de nous contacter. Vous pouvez modifier votre choix
            à tout moment depuis le bas de chaque page.
          </p>
          <button type="button" className="button cookie-settings-link">
            Ouvrir mes préférences cookies
          </button>
        </section>

        <section id="stockage">
          <h2>Ce que cette version utilise</h2>
          <p>
            Votre choix est enregistré dans le stockage local de votre navigateur
            sous le nom <code>indeora_cookie_preferences_v1</code>, avec la date
            de votre décision. Il est mémorisé pendant 6 mois sur cet appareil.
            Après cette durée, nous vous proposons de choisir à nouveau. Ce
            stockage sert uniquement à retenir vos préférences.
          </p>
          <p>
            Aucun outil publicitaire, pixel de réseau social ou outil de mesure
            d’audience n’est installé dans cette version. Les cases facultatives
            mémorisent votre préférence ; elles ne déclenchent actuellement
            aucun traceur.
          </p>
        </section>

        <section id="services">
          <h2>Services et liens externes</h2>
          <p>
            Les logos de réseaux sociaux et d’avis sont des images hébergées avec
            le site. Les liens vers Google, Trustpilot, Facebook, Instagram et
            WhatsApp n’intègrent pas leurs widgets dans nos pages. Ces services
            appliquent leur propre politique lorsque vous ouvrez un lien.
          </p>
          <p>
            Les polices de caractères sont chargées depuis Google Fonts. Leur
            chargement implique une connexion à ce service, distincte des cookies
            facultatifs. Le service d’hébergement peut également assurer la
            sécurité et le fonctionnement de l’accès au site.
          </p>
        </section>

        <section id="effacer">
          <h2>Effacer un choix enregistré</h2>
          <p>
            Vous pouvez supprimer les données de ce site dans les paramètres de
            votre navigateur. Votre choix sera alors demandé à nouveau lors
            d’une prochaine visite. Si votre navigateur bloque le stockage
            local, votre choix s’applique à la page ouverte et peut être
            redemandé ensuite.
          </p>
        </section>

        <section id="contact">
          <h2>Une question sur vos données ?</h2>
          <p>
            Écrivez à{" "}
            <a href="mailto:bonjour@indeoravoyages.com">
              bonjour@indeoravoyages.com
            </a>
            . Vous pouvez aussi consulter nos{" "}
            <a href="/mentions-legales-cgu">
              mentions légales et informations sur vos données
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}