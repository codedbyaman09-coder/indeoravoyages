export default function Content() {
  return (
    <main id="main-content" className="legal-page">
      <div className="legal-intro">
        <p className="eyebrow">{"INDEORA VOYAGES"}</p>

        <h1>{"Mentions légales & CGU"}</h1>

        <p>
          {"Les informations sur notre société, l’utilisation de ce site et vos données personnelles."}
        </p>
      </div>

      <div className="legal-body">
        <section id="editeur">
          <h2>{"Éditeur du site"}</h2>

          <dl>
            <dt>{"Raison sociale"}</dt>
            <dd>{"Indeora Voyages Private Limited"}</dd>

            <dt>{"Forme juridique"}</dt>
            <dd>{"Société privée de droit indien"}</dd>

            <dt>{"Numéro d’immatriculation (CIN)"}</dt>
            <dd>{"U52291RJ2026PTC114099"}</dd>

            <dt>{"Numéro d’enregistrement"}</dt>
            <dd>{"114099 · Registrar of Companies, Jaipur"}</dd>

            <dt>{"Date de constitution"}</dt>
            <dd>{"8 mai 2026"}</dd>

            <dt>{"Siège social"}</dt>
            <dd>
              {"Shop No. 107, 1st Floor, Shanti Tower, Bikaner, Rajasthan 334001, Inde"}
            </dd>

            <dt>{"Responsable de publication"}</dt>
            <dd>{"Vishnu Swami"}</dd>
          </dl>

          <p>
            {"Contact : "}
            <a href="mailto:bonjour@indeoravoyages.com">
              {"bonjour@indeoravoyages.com"}
            </a>
            {" · "}
            <a href="https://wa.me/919351421959">
              {"+91 93514 21959"}
            </a>
            {"."}
          </p>

          <p>
            {"Votre interlocuteur en France : Xavier · "}
            <a href="mailto:xavier@indeoravoyages.com">
              {"xavier@indeoravoyages.com"}
            </a>
            {" · "}
            <a href="https://wa.me/33754376640">
              {"+33 7 54 37 66 40"}
            </a>
            {"."}
          </p>

          <p className="legal-note">
            {"Identification publique de la société : "}
            <a
              href="https://www.zaubacorp.com/INDEORA-VOYAGES-PRIVATE-LIMITED-U52291RJ2026PTC114099"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"consulter la fiche d’entreprise"}
            </a>
            {"."}
          </p>
        </section>

        <section id="hebergement">
          <h2>{"Hébergement"}</h2>

          <p>
            {"Cette version de présentation est publiée avec le service Sites de OpenAI. "}
            <a
              href="https://openai.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"Consulter le site du fournisseur"}
            </a>
            {". Pour une question concernant ce site, contactez Indeora à l’adresse ci-dessus."}
          </p>
        </section>

        <section id="utilisation">
          <h2>{"Utilisation du site"}</h2>

          <p>
            {"Ce site présente nos destinations, nos idées de voyage et notre équipe. Il vous permet de préparer un projet et de nous contacter. Les durées, étapes et hébergements présentés sont des inspirations : les prestations disponibles sont précisées dans votre proposition personnelle."}
          </p>

          <p>
            {"La consultation du site ne constitue pas une réservation. Votre voyage est confirmé selon les modalités indiquées dans votre devis et les documents contractuels transmis avant votre engagement. "}
            <a href="/conditions-de-voyage">
              {"Consulter les conditions de vente"}
            </a>
            {"."}
          </p>

          <p>
            {"Nous actualisons les informations avec soin. Les formalités, horaires et conditions locales peuvent évoluer. Pour préparer votre départ, vérifiez les informations officielles en vigueur et échangez avec notre équipe."}
          </p>
        </section>

        <section id="contenus">
          <h2>{"Textes, photographies et marques"}</h2>

          <p>
            {"Les textes, la marque Indeora et les éléments créés pour ce site sont protégés par les droits applicables. Toute réutilisation nécessite l’autorisation du titulaire concerné. Les photographies de tiers restent soumises à leurs licences ; les crédits sont indiqués en bas de page."}
          </p>

          <p>
            {"Les marques Google, Trustpilot, Facebook et Instagram appartiennent à leurs titulaires. Leurs logos identifient uniquement les services vers lesquels nos liens vous dirigent."}
          </p>
        </section>

        <section id="donnees">
          <h2>{"Vos données personnelles"}</h2>

          <p>
            {"Les informations que vous nous communiquez par courriel ou WhatsApp servent à répondre à votre demande, préparer votre proposition et organiser votre voyage. Merci de ne pas envoyer de document d’identité ou de donnée sensible lors d’un premier échange si cela n’est pas nécessaire."}
          </p>

          <p>
            {"Dans cette version, le formulaire de projet prépare un courriel dans votre messagerie ; votre demande est transmise lorsque vous envoyez ce message. Le guide de discussion propose des réponses préparées et ne fait pas appel à un service d’intelligence artificielle externe."}
          </p>

          <p>
            {"Selon la nature de votre demande, les informations utiles à l’organisation sont partagées avec les prestataires concernés. Pour demander l’accès, la rectification ou la suppression de vos données, ou poser une question sur leur conservation, écrivez à "}
            <a href="mailto:bonjour@indeoravoyages.com">
              {"bonjour@indeoravoyages.com"}
            </a>
            {". Certaines données peuvent être conservées pour respecter les obligations liées à votre dossier."}
          </p>

          <p>
            {"La gestion des préférences est décrite sur notre "}
            <a href="/cookies">{"page Cookies"}</a>
            {"."}
          </p>
        </section>

        <section id="liens">
          <h2>{"Liens vers d’autres services"}</h2>

          <p>
            {"Les avis et réseaux sociaux s’ouvrent sur les sites de leurs éditeurs. Leurs propres conditions d’utilisation et politiques de confidentialité s’appliquent dès que vous les consultez."}
          </p>
        </section>
      </div>
    </main>
  );
}