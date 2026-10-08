export default function Page() {
  return (
    <>
      <a className={"skip-link"} href={"#main-content"}>
        {"Aller au contenu"}
      </a>
      <main id={"main-content"}>
        <section className={"page-hero"}>
          <nav className={"hero-breadcrumbs"} aria-label={"Fil d’Ariane"}>
            <a href={"/"}>{"Accueil"}</a>
            <span>{"/"}</span>
            <span>
              {
                "Pushkar, le Rajasthan se rassemble — voyage autour des festivals en Inde"
              }
            </span>
          </nav>
          <img
            src={"/indeora-history-original-opt-1200.webp"}
            alt={
              "Un chamelier au bord de l’eau au coucher du soleil, photographie du site Indeora"
            }
            decoding={"async"}
            fetchPriority={"high"}
            width={"1200"}
            height={"900"}
            srcSet={
              "/indeora-history-original-opt-480.webp 480w, /indeora-history-original-opt-960.webp 960w, /indeora-history-original-opt-1200.webp 1200w"
            }
            sizes={"100vw"}
          />
          <div className={"hero-page-copy"}>
            <p className={"eyebrow"}>
              {"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE"}
            </p>
            <h1>{"Pushkar, le Rajasthan se rassemble"}</h1>
            <p>
              {
                "La foire et le pèlerinage de Pushkar réunissent plusieurs facettes du Rajasthan. Le voyage demande de distinguer les manifestations et les temps religieux."
              }
            </p>
          </div>
          <figcaption className={"page-hero-caption"}>
            {"ILLUSTRATION · PAYSAGES DE L’INDE"}
          </figcaption>
        </section>

        <section className="festival-guide-intro">
          <div className="fgi-header">
            <p className="eyebrow">COMPRENDRE AVANT DE PARTIR</p>
            <h2>La foire de Pushkar : les repères essentiels</h2>
            <p className="fgi-subtext">
              Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.
            </p>
          </div>
          
          <div className="fgi-facts">
            <div className="fact-item">
              <span className="fact-label">Période habituelle</span>
              <strong className="fact-value">Octobre–novembre - période de Kartik Purnima</strong>
            </div>
            <div className="fact-item">
              <span className="fact-label">Régions à découvrir</span>
              <strong className="fact-value">Pushkar, près d&apos;Ajmer au Rajasthan</strong>
            </div>
            <div className="fact-item">
              <span className="fact-label">Avant de réserver</span>
              <strong className="fact-value">Vérifier la date, les accès et le programme de votre année avec l&apos;organisateur.</strong>
            </div>
          </div>

          <div className="fgi-nav">
            <span className="nav-label">DANS CETTE PAGE</span>
            <nav className="nav-links">
              <a href="#origines">Origines</a>
              <a href="#quand">Quand</a>
              <a href="#traditions">Traditions</a>
              <a href="#importance">Importance</a>
              <a href="#saveurs">Saveurs</a>
              <a href="#le-deroulement">Le déroulement</a>
              <a href="#les-lieux">Les lieux</a>
              <a href="#reperes-pratiques">Repères pratiques</a>
              <a href="#votre-visite">Votre visite</a>
              <a href="#sources-officielles">Sources officielles</a>
            </nav>
          </div>

          <style>{`
            .festival-guide-intro {
              background-color: #fff;
              padding: 80px 5vw;
              color: #242727;
            }
            .fgi-header {
              max-width: 900px;
              margin: 0 auto 60px;
            }
            .fgi-header .eyebrow {
              color: #888;
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 1.5px;
              text-transform: uppercase;
              margin-bottom: 24px;
            }
            .fgi-header h2 {
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              margin: 0 0 24px 0;
            }
            .fgi-subtext {
              font-size: 16px;
              line-height: 1.8;
              color: #555d55;
            }
            .fgi-facts {
              max-width: 900px;
              margin: 0 auto 60px;
              display: flex;
              gap: 40px;
              justify-content: space-between;
            }
            .fact-item {
              flex: 1;
              display: flex;
              flex-direction: column;
              gap: 8px;
            }
            .fact-label {
              font-size: 13px;
              color: #888;
            }
            .fact-value {
              font-size: 15px;
              font-weight: 500;
              color: #555d55;
              line-height: 1.4;
            }
            .fgi-nav {
              max-width: 900px;
              margin: 0 auto;
              border-top: 1px solid #e3e3da;
              padding-top: 32px;
              display: flex;
              gap: 24px;
              align-items: flex-start;
            }
            .nav-label {
              font-size: 13px;
              color: #888;
              font-weight: 600;
              letter-spacing: 1px;
              white-space: nowrap;
              padding-top: 2px;
            }
            .nav-links {
              display: flex;
              flex-wrap: wrap;
              gap: 16px 24px;
            }
            .nav-links a {
              color: #555d55;
              text-decoration: underline;
              text-underline-offset: 4px;
              text-decoration-color: #d4d4d4;
              font-size: 15px;
              transition: text-decoration-color 0.2s;
            }
            .nav-links a:hover {
              text-decoration-color: #555d55;
            }

            @media (max-width: 900px) {
              .fgi-header h2 {
                font-size: 34px;
              }
              .fgi-facts {
                flex-direction: column;
                gap: 24px;
              }
              .fgi-nav {
                flex-direction: column;
                gap: 16px;
              }
            }
          `}</style>
        </section>

        <div className="journey-facts">
          <div>
            <span>PÉRIODE HABITUELLE</span>
            <strong>Automne</strong>
          </div>
          <div>
            <span>OÙ VOYAGER</span>
            <strong>Pushkar & Rajasthan</strong>
          </div>
          <div>
            <span>À PRÉVOIR</span>
            <strong>Dates à confirmer pour votre année</strong>
          </div>
        </div>
        <div className="cv-content-sections">
          <div className="hc-container">
            <article id="origines" className="hc-article">
              <p className="eyebrow">LA FOIRE DE PUSHKAR</p>
              <h2>Le nom, les origines et les récits.</h2>
              <p>Pushkar est traditionnellement associé au lotus. Selon une légende hindoue, Brahma laisse tomber une fleur dont la chute donne naissance au lac sacré. Cette histoire explique le lien entre la ville, son nom et le pèlerinage. Le temple de Brahma est l&apos;un de ses repères majeurs ; le récit doit être présenté comme une tradition religieuse, et non comme une origine géologique du lac.</p>
              <p>La foire, ou mela, associe le commerce des animaux et un rassemblement religieux autour de Kartik Purnima, la pleine lune de Kartik. Les échanges de bétail répondent à une vie économique rurale ; les pèlerins viennent pour le lac et les lieux de culte. Les manifestations culturelles organisées ajoutent une troisième dimension. Ces temps se croisent, mais leur rythme n&apos;est pas identique.</p>
            </article>

            <hr className="hc-divider" />

            <article id="quand" className="hc-article">
              <p className="eyebrow">LA FOIRE DE PUSHKAR</p>
              <h2>Quand la fête a-t-elle lieu ?</h2>
              <p>La période tombe généralement en octobre ou novembre. Le commerce des animaux peut être actif avant le sommet du pèlerinage ; les spectacles suivent un programme distinct. Si vous souhaitez voir les animaux, il faut choisir vos dates pour cela, et pas seulement arriver le jour de la pleine lune. Vérifiez le calendrier officiel de la foire pour votre année.</p>
            </article>

            <hr className="hc-divider" />

            <article id="traditions" className="hc-article">
              <p className="eyebrow">LA FOIRE DE PUSHKAR</p>
              <h2>Ce que l&apos;on peut voir et comprendre.</h2>
              <figure className="hc-figure">
                <img
                  src="/festival-pushkar-960.webp"
                  alt="Dromadaire paré pour la foire de Pushkar"
                  width="960"
                  height="640"
                  loading="lazy"
                />
                <figcaption>
                  Dromadaire paré pour la foire de Pushkar, au Rajasthan. <u>anurag agnihotri</u> · <u>CC BY 2.0</u> · WebP, sans recadrage.
                </figcaption>
              </figure>
              <p>Selon les jours, on découvre des négociations, des animaux ornés, des marchés, des musiques et des concours annoncés au programme. Autour du lac, les ghats accueillent les pratiques religieuses et les pèlerins. La foire n&apos;est pas une représentation permanente : certains terrains changent rapidement d&apos;activité. Un guide aide à distinguer les lieux de commerce, les scènes culturelles et les espaces de recueillement.</p>
            </article>

            <hr className="hc-divider" />

            <article id="importance" className="hc-article">
              <p className="eyebrow">LA FOIRE DE PUSHKAR</p>
              <h2>Pourquoi cette fête compte.</h2>
              <p>Pushkar montre comment une petite ville relie un pèlerinage, des échanges ruraux et l&apos;accueil de visiteurs. Son intérêt est dans ces voisinages, pas seulement dans le nombre de dromadaires. Comprendre un marché ou écouter l&apos;explication d&apos;un ghat rend le parcours plus précis. Les pèlerins et les vendeurs ont leur propre raison d&apos;être là ; ils ne sont pas des figurants.</p>
            </article>

            <hr className="hc-divider" />

            <article id="saveurs" className="hc-article">
              <p className="eyebrow">LA FOIRE DE PUSHKAR</p>
              <h2>Les saveurs et les moments de partage.</h2>
              <p>La découverte culinaire se fait dans le respect du caractère sacré de la ville et de ses usages végétariens. Aucun menu unique ne définit la foire. Choisissez une adresse calme pour goûter des préparations locales et demandez la composition des plats. Une pause hors des terrains de rassemblement permet aussi de retrouver un peu de fraîcheur et de repos.</p>
            </article>

            <hr className="hc-divider" />

            <article id="le-deroulement" className="hc-article">
              <p className="eyebrow">LA FOIRE DE PUSHKAR</p>
              <h2>Le lac sacré et la rencontre des éleveurs</h2>
              
              <h3>Le récit de Brahma</h3>
              <p>Une tradition religieuse associe la naissance du lac à un lotus lié à Brahma. Le nom de Pushkar est souvent rapproché de ce motif. Ce récit appartient à la géographie sacrée du lieu ; il ne remplace pas une histoire documentée de la ville. Le temple de Brahma et les ghats donnent au pèlerinage une place centrale, même lorsque la foire attire l&apos;attention des visiteurs.</p>
              
              <h3>Kartik Purnima et le pèlerinage</h3>
              <p>La pleine lune de Kartik est un moment important du rassemblement. Les fidèles viennent pour les pratiques religieuses autour du lac, tandis que d&apos;autres activités se déroulent sur les espaces de foire. Le calendrier du commerce animal et celui des manifestations publiques ne se superposent pas toujours. Arriver au dernier jour peut permettre de voir le pèlerinage sans retrouver la même activité des éleveurs.</p>
              
              <h3>Une économie rurale derrière la fête</h3>
              <p>Le rassemblement des éleveurs permet d&apos;approcher la place du bétail, des déplacements et des échanges dans la vie régionale. Les conditions du commerce et le nombre d&apos;animaux évoluent d&apos;une édition à l&apos;autre. Évitez les promesses fondées sur des photographies anciennes. Le programme touristique offre une lecture différente de celle des personnes venues travailler : garder cette distinction rend la visite plus juste.</p>
            </article>

            <hr className="hc-divider" />

            <article id="les-lieux" className="hc-article">
              <p className="eyebrow">LA FOIRE DE PUSHKAR</p>
              <h2>Deux espaces, deux façons de regarder</h2>
              
              <h3>Autour du lac</h3>
              <p>Les ghats sont des lieux de pratique, pas des gradins pour une photographie panoramique. Respectez les règles concernant les chaussures, les prises de vue et les cérémonies. Un guide peut expliquer les gestes à distance sans vous entraîner dans un rite non souhaité. Demandez clairement ce qui est proposé et ce qui est payant avant d&apos;accepter un service religieux.</p>
              
              <h3>Sur le terrain de foire</h3>
              <p>Les animations, spectacles et concours éventuels suivent le programme officiel. Choisissez les moments qui vous intéressent et gardez un point de rendez-vous facile à retrouver. La poussière, les sols irréguliers et le soleil peuvent fatiguer ; un parcours court et une pause valent mieux qu&apos;une présence continue. Photographiez les personnes avec leur accord et évitez de gêner les échanges commerciaux.</p>
            </article>

            <hr className="hc-divider" />

            <article id="reperes-pratiques" className="hc-article">
              <p className="eyebrow">LA FOIRE DE PUSHKAR</p>
              <h2>Passer plusieurs jours à Pushkar</h2>
              
              <h3>La ville en dehors du grand rassemblement</h3>
              <p>Une promenade dans les rues, les boutiques et les environs montre une ville qui existe toute l&apos;année. Les cafés et les hébergements n&apos;offrent pas tous la même atmosphère ; choisissez selon votre besoin de calme. Une excursion vers Ajmer peut compléter la compréhension de la région, mais elle ne doit pas supprimer le temps nécessaire à la foire et au lac.</p>
              
              <h3>Quelle période et quelles saveurs ?</h3>
              <p>Pour les animaux, le pèlerinage ou les concerts, les jours les plus adaptés peuvent être différents : partez de votre centre d&apos;intérêt puis vérifiez l&apos;édition. La cuisine de Pushkar est largement végétarienne et les règles locales doivent être respectées. Goûtez dans un établissement soigneusement choisi, gardez de l&apos;eau à disposition et prévoyez une couche pour les matinées fraîches de l&apos;automne. Réservez l&apos;hébergement assez tôt pour choisir sa situation.</p>
            </article>

            <hr className="hc-divider" />

            <article id="votre-visite" className="hc-article">
              <p className="eyebrow">LA FOIRE DE PUSHKAR</p>
              <h2>Vivre la fête à votre rythme.</h2>
              <p>Consacrez un temps aux terrains de la foire et un autre à la ville, plutôt que de passer sans transition d&apos;un marché d&apos;animaux à un rite au bord du lac. Pushkar peut s&apos;inscrire entre Jaipur et d&apos;autres étapes du Rajasthan. Les hébergements se remplissent pendant la foire : le confort et la distance à pied deviennent des critères aussi importants que la vue.</p>
              <p>Demandez avant les portraits, gardez vos distances avec les animaux et suivez les règles de photographie et de chaussures sur les ghats. Ne photographiez pas les bains rituels sans autorisation. Toute cérémonie ou offrande payante doit être expliquée et acceptée clairement à l&apos;avance. Prévoir une visite accompagnée et des pauses aide à apprécier l&apos;ambiance sans rester toute la journée dans la foule.</p>
            </article>

            <hr className="hc-divider" />

            <article id="sources-officielles" className="hc-article">
              <p className="eyebrow">POUR ALLER PLUS LOIN</p>
              <h2>Sources officielles et informations utiles.</h2>
              <p>Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l&apos;année suivante. Les liens s&apos;ouvrent dans un nouvel onglet.</p>
              <ul className="hc-sources-list">
                <li>
                  <a href="#" target="_blank" rel="noopener noreferrer">Rajasthan Tourism · la foire de Pushkar</a>
                </li>
                <li>
                  <a href="#" target="_blank" rel="noopener noreferrer">Rajasthan Tourism · histoire et lieux de Pushkar</a>
                </li>
              </ul>
            </article>
          </div>
          <style>{`
            .cv-content-sections {
              background-color: #fff;
              padding: 60px 5vw;
            }
            .hc-container {
              max-width: 900px;
              margin: 0 auto;
            }
            .hc-article .eyebrow {
              color: #c6a86d;
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 1.5px;
              text-transform: uppercase;
              margin-bottom: 24px;
            }
            .hc-article h2 {
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              color: #242727;
              margin: 0 0 32px 0;
            }
            .hc-article h3 {
              font-family: "Inter", sans-serif;
              font-size: 18px;
              font-weight: 600;
              color: #242727;
              margin: 40px 0 16px 0;
            }
            .hc-article p {
              font-size: 16px;
              line-height: 1.8;
              color: #555d55;
              margin-bottom: 24px;
            }
            .hc-article p:last-child {
              margin-bottom: 0;
            }
            .hc-figure {
              margin: 40px 0;
            }
            .hc-figure img {
              width: 100%;
              height: auto;
              display: block;
            }
            .hc-figure figcaption {
              margin-top: 12px;
              font-size: 13px;
              color: #727970;
            }
            .hc-figure figcaption u {
              text-decoration-color: #d4d4d4;
              text-underline-offset: 3px;
            }
            .hc-divider {
              border: none;
              border-top: 1px solid #e3e3da;
              margin: 60px 0;
            }
            .hc-sources-list {
              list-style: none;
              padding: 0;
              margin: 40px 0 0 0;
            }
            .hc-sources-list li {
              border-bottom: 1px solid #e3e3da;
            }
            .hc-sources-list a {
              display: block;
              padding: 24px 0;
              color: #555d55;
              font-size: 16px;
              text-decoration: none;
              transition: color 0.2s;
            }
            .hc-sources-list a:hover {
              color: #80612f;
            }
            @media (max-width: 900px) {
              .hc-article h2 {
                font-size: 34px;
              }
            }
          `}</style>
        </div>

        <section className="voyage-section">
          <div className="vs-container">
            <h2 className="vs-heading">Un voyage, pas seulement un événement.</h2>
            <div className="vs-content">
              <p>Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l&apos;inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.</p>
              <p>Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.</p>
            </div>
          </div>
          <style>{`
            .voyage-section {
              background-color: #fff;
              padding: 80px 5vw;
              border-bottom: 1px solid #e3e3da;
            }
            .vs-container {
              max-width: 900px;
              margin: 0 auto;
              display: flex;
              justify-content: space-between;
              gap: 60px;
            }
            .vs-heading {
              flex: 1;
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              color: #242727;
              margin: 0;
              line-height: 1.2;
              max-width: 320px;
            }
            .vs-content {
              flex: 1;
              max-width: 600px;
            }
            .vs-content p {
              font-size: 16px;
              line-height: 1.8;
              color: #555d55;
              margin-bottom: 24px;
            }
            .vs-content p:last-child {
              margin-bottom: 0;
            }
            @media (max-width: 900px) {
              .vs-container {
                flex-direction: column;
                gap: 40px;
              }
              .vs-heading {
                max-width: 100%;
                font-size: 34px;
              }
            }
          `}</style>
        </section>
        <section className={"section"}>
          <a className={"text-link"} href={"/inspirations#octobre"}>
            {"Retrouver les inspirations de la saison"}
          </a>
        </section>
        <section className={"festival-context"} id={"lecture-3"}>
          <div>
            <p className={"eyebrow"}>{"LE REGARD INDEORA"}</p>
            <h2>{"Le rassemblement et le pèlerinage."}</h2>
            <p>
              {
                "Pushkar associe une foire à des temps religieux et à la vie d’une petite ville. Les différents événements demandent de choisir les dates avec précision."
              }
            </p>
          </div>
          <aside>
            <p className={"eyebrow"}>{"POUR BIEN LE VIVRE"}</p>
            <p>
              {
                "Le calendrier officiel et l’affluence influencent le séjour. Nous anticipons les hébergements et conservons un rythme adapté autour des visites."
              }
            </p>
            <a className={"text-link"} href={"/creer-mon-voyage?envie=pushkar"}>
              {"Imaginer mon voyage autour de cette fête"}
            </a>
          </aside>
        </section>
        <section className={"page-cta section"}>
          <p className={"eyebrow"}>{"LA SUITE S’ÉCRIT AVEC VOUS"}</p>
          <h2>{"Et si nous en parlions ?"}</h2>
          <p>
            {
              "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent."
            }
          </p>
          <a
            className={"button gold"}
            href={
              "/creer-mon-voyage?envie=Pushkar,%20le%20Rajasthan%20se%20rassemble"
            }
          >
            {"Créons votre voyage"}
          </a>
        </section>
        <section
          className={"why-indeora section"}
          aria-label={"Pourquoi voyager avec Indeora"}
        >
          <div className={"why-heading"}>
            <div>
              <p className={"eyebrow"}>{"L’ATTENTION INDEORA"}</p>
              <h2>
                {"Pourquoi voyager "}
                <em>{"avec Indeora ?"}</em>
              </h2>
            </div>
            <a className={"text-link"} href={"/a-propos"}>
              {"Rencontrer notre équipe →"}
            </a>
          </div>
          <div className={"why-grid"}>
            <article>
              <span
                className={"why-illustration why-illustration-1"}
                aria-hidden={"true"}
              ></span>
              <h3>{"Experts locaux"}</h3>
              <p>
                {
                  "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."
                }
              </p>
            </article>
            <article>
              <span
                className={"why-illustration why-illustration-2"}
                aria-hidden={"true"}
              ></span>
              <h3>{"Voyages sur mesure"}</h3>
              <p>
                {
                  "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."
                }
              </p>
            </article>
            <article>
              <span
                className={"why-illustration why-illustration-3"}
                aria-hidden={"true"}
              ></span>
              <h3>{"Guides privés"}</h3>
              <p>
                {
                  "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."
                }
              </p>
            </article>
            <article>
              <span
                className={"why-illustration why-illustration-4"}
                aria-hidden={"true"}
              ></span>
              <h3>{"Assistance voyage 24h/24 et 7j/7"}</h3>
              <p>
                {
                  "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
                }
              </p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
