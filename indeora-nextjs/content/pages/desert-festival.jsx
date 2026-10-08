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
                "Le désert se met à chanter — voyage autour des festivals en Inde"
              }
            </span>
          </nav>
          <img
            src={"/jaipur-opt-1600.webp"}
            alt={"Architecture du Rajasthan, illustration de la région"}
            width={"4032"}
            height={"3024"}
            decoding={"async"}
            fetchPriority={"high"}
            srcSet={
              "/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"
            }
            sizes={"100vw"}
          />
          <div className={"hero-page-copy"}>
            <p className={"eyebrow"}>
              {"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE"}
            </p>
            <h1>{"Le désert se met à chanter"}</h1>
            <p>
              {
                "La culture du désert se raconte à travers ses musiques, ses costumes et ses rassemblements. Une occasion de découvrir le Rajasthan sous un autre angle."
              }
            </p>
          </div>
          <figcaption className={"page-hero-caption"}>
            {"ILLUSTRATION · RAJASTHAN"}
          </figcaption>
        </section>
         <section className="festival-guide-intro">
          <div className="fgi-container">
            <p className="eyebrow">COMPRENDRE AVANT DE PARTIR</p>
            <h2>Le festival du désert : les repères essentiels</h2>
            <p className="fgi-description">
Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.

            </p>
            
            <div className="fgi-facts">
              <div className="fgi-fact">
                <span className="fgi-label">Période habituelle</span>
                <span className="fgi-value">Janvier–février, selon l’édition</span>
              </div>
              <div className="fgi-fact">
                <span className="fgi-label">Régions à découvrir</span>
                <span className="fgi-value">Jaisalmer et désert du Thar</span>
              </div>
              <div className="fgi-fact">
                <span className="fgi-label">Avant de réserver</span>
                <span className="fgi-value">Vérifier la date, les accès et le programme de votre année avec l&apos;organisateur.</span>
              </div>
            </div>

            <hr className="fgi-divider" />

            <nav className="fgi-index" aria-label="Sommaire de cette page">
              <span className="fgi-index-label">DANS CETTE PAGE</span>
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
            .journey-facts {
              background-color: #2f3434;
              padding: 40px 5vw;
            }
            .jf-container {
              max-width: 900px;
              margin: 0 auto;
              display: grid;
              grid-template-columns: 25% 35% 40%;
              gap: 20px;
            }
            .jf-item {
              display: flex;
              flex-direction: column;
              gap: 8px;
              white-space: nowrap;
            }
            .jf-item span {
              color: #c6a86d;
              font-size: 11px;
              font-weight: 600;
              letter-spacing: 1.5px;
              text-transform: uppercase;
            }
            .jf-item strong {
              color: #ffffff;
              font-size: 14px;
              font-weight: 500;
            }
            @media (max-width: 900px) {
              .jf-container {
                flex-direction: column;
                gap: 24px;
              }
              .jf-item {
                white-space: normal;
              }
            }
            .festival-guide-intro {
              background-color: #fff;
              padding: 80px 5vw 40px;
            }
            .fgi-container {
              max-width: 900px;
              margin: 0 auto;
            }
            .festival-guide-intro .eyebrow {
              color: #767676;
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 1.5px;
              margin-bottom: 24px;
              text-transform: uppercase;
            }
            .festival-guide-intro h2 {
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              color: #242727;
              margin: 0 0 24px 0;
            }
            .fgi-description {
              font-size: 16px;
              line-height: 1.8;
              color: #555d55;
              max-width: 900px;
              margin-bottom: 48px;
            }
            .fgi-facts {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 40px;
              margin-bottom: 48px;
            }
            .fgi-fact {
              display: flex;
              flex-direction: column;
              gap: 12px;
            }
            .fgi-label {
              font-size: 13px;
              color: #767676;
            }
            .fgi-value {
              font-size: 15px;
              color: #555d55;
              line-height: 1.6;
            }
            .fgi-divider {
              border: none;
              border-top: 1px solid #e3e3da;
              margin: 0 0 32px 0;
            }
            .fgi-index {
              display: flex;
              flex-wrap: wrap;
              align-items: center;
              gap: 20px 24px;
            }
            .fgi-index-label {
              font-size: 12px;
              color: #999;
              font-weight: 600;
              letter-spacing: 1.5px;
              text-transform: uppercase;
              margin-right: 8px;
            }
            .fgi-index a {
              font-size: 15px;
              color: #555d55;
              text-decoration: none;
              border-bottom: 1px solid #d4cfc5;
              padding-bottom: 2px;
            }
            .fgi-index a:hover {
              color: #242727;
              border-bottom-color: #242727;
            }
            @media (max-width: 900px) {
              .fgi-facts {
                grid-template-columns: 1fr;
                gap: 24px;
              }
              .festival-guide-intro {
                padding: 60px 5vw 30px;
              }
              .festival-guide-intro h2 {
                font-size: 34px;
              }
            }
          `}</style>
        </section>

        <div className="journey-facts">
          <div>
            <span>PÉRIODE HABITUELLE</span>
            <strong>Hiver</strong>
          </div>
          <div>
            <span>OÙ VOYAGER</span>
            <strong>Jaisalmer & Rajasthan</strong>
          </div>
          <div>
            <span>À PRÉVOIR</span>
            <strong>Dates à confirmer pour votre année</strong>
          </div>
        </div>
        <section className="cv-content-sections">
          <div className="hc-container">
            <article id="origines" className="hc-article">
              <p className="eyebrow">LE FESTIVAL DU DÉSERT DE JAISALMER</p>
              <h2>Le nom, les origines et les récits.</h2>
              <p>Le Festival du désert, aussi appelé Maru Mahotsav, célèbre les arts et les cultures du Thar. Maru désigne le désert et mahotsav une grande fête. C&apos;est un rendez-vous culturel organisé par Rajasthan Tourism, avec des artistes et des traditions régionales. Il n&apos;est pas nécessaire de lui attribuer une légende religieuse fondatrice : son rôle est de mettre en valeur un patrimoine vivant.</p>
              <p>Les chants, les instruments, les costumes et les danses présentés viennent de pratiques transmises dans les communautés du désert. Le festival leur offre une scène publique. Il faut distinguer cette programmation d&apos;une cérémonie de village ou d&apos;une rencontre avec des musiciens chez eux : le spectacle rassemble plusieurs expressions du Rajasthan, sans résumer toute la vie du Thar.</p>
            </article>

            <hr className="hc-divider" />

            <article id="quand" className="hc-article">
              <p className="eyebrow">LE FESTIVAL DU DÉSERT DE JAISALMER</p>
              <h2>Quand la fête a-t-elle lieu ?</h2>
              <p>Le rendez-vous se tient en hiver, généralement en janvier ou février, autour de la pleine lune de Magh selon la tradition du calendrier de l&apos;événement. La durée est habituellement de trois jours. Les dates, les lieux et les horaires doivent être vérifiés dans le programme de l&apos;édition choisie : les activités en ville et celles des dunes ne se déroulent pas nécessairement le même jour.</p>
            </article>

            <hr className="hc-divider" />

            <article id="traditions" className="hc-article">
              <p className="eyebrow">LE FESTIVAL DU DÉSERT DE JAISALMER</p>
              <h2>Ce que l&apos;on peut voir et comprendre.</h2>
              <figure className="hc-figure">
                <img src="/festival-jaisalmer-960.webp" alt="Festival du désert aux dunes de Sam, près de Jaisalmer, le 9 février 2009." />
                <figcaption>
                  Festival du désert aux dunes de Sam, près de Jaisalmer, le 9 février 2009. <a href="#" target="_blank" rel="noopener noreferrer">Yogesh Mankar</a> · <a href="#" target="_blank" rel="noopener noreferrer">Domaine public</a> · WebP, sans recadrage.
                </figcaption>
              </figure>
              <p>La programmation peut réunir processions, musiques populaires, danses, concours de turbans ou de moustaches, ainsi que des activités autour des dromadaires. Certains spectacles ont lieu dans le cadre de Jaisalmer, d&apos;autres près de Sam. Tous les numéros ne sont pas proposés à chaque édition. Un guide peut expliquer les instruments, les costumes et l&apos;origine des interprètes au lieu de laisser les spectacles sans contexte.</p>
            </article>

            <hr className="hc-divider" />

            <article id="importance" className="hc-article">
              <p className="eyebrow">LE FESTIVAL DU DÉSERT DE JAISALMER</p>
              <h2>Pourquoi cette fête compte.</h2>
              <p>Ce rendez-vous aide à percevoir le désert comme une région habitée, avec des métiers, des mémoires et des savoir-faire. Pour les artistes, il constitue une occasion de présenter leur travail à un public plus large. Pour le voyageur, sa valeur tient à la qualité de l&apos;écoute et de la rencontre : le Thar possède une culture qui dépasse largement l&apos;image des dunes.</p>
            </article>

            <hr className="hc-divider" />

            <article id="saveurs" className="hc-article">
              <p className="eyebrow">LE FESTIVAL DU DÉSERT DE JAISALMER</p>
              <h2>Les saveurs et les moments de partage.</h2>
              <p>Le séjour permet de découvrir les cuisines du Rajasthan occidental, avec des préparations adaptées à un milieu sec. Une dégustation locale peut compléter la visite, mais aucun plat unique ne définit le programme du festival. Demandez les ingrédients, le niveau d&apos;épices et les options végétariennes ; privilégiez un repas préparé à votre rythme plutôt qu&apos;une succession de stands.</p>
            </article>

            <hr className="hc-divider" />

            <article id="le-deroulement" className="hc-article">
              <p className="eyebrow">LE FESTIVAL DU DÉSERT DE JAISALMER</p>
              <h2>Le désert comme scène culturelle</h2>
              <p className="hc-subtitle">Une manifestation culturelle, pas un rite ancien unique</p>
              <p>Le Festival du désert de Jaisalmer présente des traditions régionales dans un événement organisé. Son programme rassemble des artistes et des animations ; il ne faut pas confondre l&apos;âge de ces pratiques avec celui du festival. Le mot « désert » renvoie ici au Thar, à ses paysages et aux communautés qui y vivent, plutôt qu&apos;à un espace vide ou inhabité.</p>
              
              <p className="hc-subtitle">Écouter avant de photographier</p>
              <p>Les chants, les instruments et les styles de jeu expriment des histoires locales. Un concert devient plus intéressant quand on connaît le nom des artistes et celui des instruments. Demandez au guide de présenter les interprètes, quand ces informations sont disponibles, et d&apos;expliquer les paroles ou le contexte. Les traditions musicales ne se résument pas à un accompagnement sonore pour une soirée sur les dunes.</p>
              
              <p className="hc-subtitle">Des costumes aux savoir-faire</p>
              <p>Turbans, textiles, bijoux et broderies témoignent de gestes et de codes régionaux. Les démonstrations publiques n&apos;expliquent pas toute la vie quotidienne : les personnes présentes ne portent pas nécessairement une tenue de fête tous les jours. Une visite chez un artisan, indépendante du programme, permet de comprendre les matières, le temps de fabrication et les usages des objets.</p>
            </article>

            <hr className="hc-divider" />

            <article id="les-lieux" className="hc-article">
              <p className="eyebrow">LE FESTIVAL DU DÉSERT DE JAISALMER</p>
              <h2>Composer une visite à Jaisalmer</h2>
              <p className="hc-subtitle">Le programme en ville</p>
              <p>Consultez les lieux, horaires et conditions d&apos;accès de l&apos;édition choisie. Les représentations et les animations peuvent être réparties entre plusieurs espaces. Évitez de multiplier les transferts pour voir chaque numéro : un programme bien choisi avec du temps pour écouter vaut mieux qu&apos;une suite de passages rapides. L&apos;affluence peut changer les temps de trajet et la disponibilité des hébergements.</p>
              
              <p className="hc-subtitle">Le fort, les havelis et les environs</p>
              <p>Gardez une demi-journée pour lire la ville : architecture de grès, maisons de marchands et rues habitées racontent une autre histoire du désert. Une sortie dans les environs peut compléter la visite, sans promettre le silence absolu sur les sites très fréquentés. Demandez quels villages, quelles dunes et quels temps de route sont prévus, et si la sortie correspond réellement à votre rythme.</p>
            </article>

            <hr className="hc-divider" />

            <article id="reperes-pratiques" className="hc-article">
              <p className="eyebrow">LE FESTIVAL DU DÉSERT DE JAISALMER</p>
              <h2>Le voyage derrière les images</h2>
              <p className="hc-subtitle">Chameaux et vie pastorale</p>
              <p>Le chameau a joué un rôle important dans les déplacements et les économies du désert. Les concours ou défilés éventuels montrent une facette festive de cette relation. Ils ne sont pas une obligation pour le visiteur. Avant une activité avec un animal, observez les conditions de soin et choisissez librement de rester spectateur ; le programme culturel offre d&apos;autres façons de découvrir la région.</p>
              
              <p className="hc-subtitle">Qu&apos;emporter pour une soirée ?</p>
              <p>Même après une journée ensoleillée, les soirées d&apos;hiver peuvent être fraîches. Prévoyez une couche chaude, de l&apos;eau et des chaussures fermées pour les sols irréguliers. Le sable et le vent demandent aussi de protéger le matériel. Pour les personnes sensibles au bruit ou à la foule, choisissez une représentation plus courte et organisez un point de retour précis avec le chauffeur.</p>
            </article>

            <hr className="hc-divider" />

            <article id="votre-visite" className="hc-article">
              <p className="eyebrow">LE FESTIVAL DU DÉSERT DE JAISALMER</p>
              <h2>Vivre la fête à votre rythme.</h2>
              <p>Prévoyez du temps pour la ville de Jaisalmer et pour les déplacements vers les dunes. Une matinée culturelle, une pause et un spectacle en fin de journée forment un parcours plus lisible qu&apos;une course entre tous les événements. Les places, accès et éventuels billets dépendent du programme annoncé. Une soirée musicale privée ne doit pas être présentée comme faisant automatiquement partie du festival.</p>
              <p>Les soirées d&apos;hiver peuvent être fraîches : emportez une couche chaude et protégez le matériel de la poussière. Demandez l&apos;autorisation pour les portraits, rémunérez correctement une rencontre organisée et choisissez des activités qui respectent les animaux. Le lendemain, une promenade guidée dans la ville aide à relier ce que vous avez vu sur scène à l&apos;histoire des lieux.</p>
            </article>

            <hr className="hc-divider" />

            <article id="sources-officielles" className="hc-article">
              <p className="eyebrow">POUR ALLER PLUS LOIN</p>
              <h2>Sources officielles et informations utiles.</h2>
              <p>Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l&apos;année suivante. Les liens s&apos;ouvrent dans un nouvel onglet.</p>
              
              <ul className="hc-links">
                <li><a href="#" target="_blank" rel="noopener noreferrer">Rajasthan Tourism · Festival du désert et autres fêtes</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer">Festival du désert · site officiel de Jaisalmer</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer">Rajasthan Tourism · découvrir Jaisalmer</a></li>
              </ul>
            </article>

            <hr className="hc-divider" />

            <article className="split-article">
              <h2>Un voyage, pas seulement un événement.</h2>
              <div className="split-text">
                <p>Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l&apos;inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.</p>
                <p>Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.</p>
              </div>
            </article>
          </div>
          <style>{`
            .cv-content-sections {
              background-color: #fff;
              padding: 20px 5vw 80px;
            }
            .hc-container {
              max-width: 900px;
              margin: 0 auto;
            }
            .hc-article {
              padding: 40px 0;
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
              line-height: 1.2;
            }
            .hc-article p {
              font-size: 16px;
              line-height: 1.8;
              color: #555d55;
              margin-bottom: 24px;
            }
            .hc-article .hc-subtitle {
              font-size: 18px;
              font-weight: 600;
              color: #242727;
              margin: 40px 0 16px 0;
            }
            .hc-divider {
              border: none;
              border-top: 1px solid #e3e3da;
              margin: 0;
            }
            .hc-figure {
              margin: 0 0 32px 0;
            }
            .hc-figure img {
              width: 100%;
              height: auto;
              display: block;
              margin-bottom: 12px;
            }
            .hc-figure figcaption {
              font-size: 13px;
              color: #767676;
              line-height: 1.5;
            }
            .hc-figure figcaption a {
              color: inherit;
              text-decoration: underline;
              text-decoration-color: #d4cfc5;
              text-underline-offset: 2px;
            }
            .hc-figure figcaption a:hover {
              color: #242727;
              text-decoration-color: #242727;
            }
            .hc-links {
              list-style: none;
              padding: 0;
              margin: 32px 0 0 0;
              border-top: 1px solid #e3e3da;
            }
            .hc-links li {
              border-bottom: 1px solid #e3e3da;
            }
            .hc-links a {
              display: block;
              padding: 16px 0;
              color: #80612f;
              text-decoration: none;
              font-size: 15px;
            }
            .hc-links a:hover {
              color: #242727;
            }
            .split-article {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 40px;
              align-items: flex-start;
              padding: 60px 0;
            }
            .split-article h2 {
              margin: 0;
              font-size: 34px;
            }
            .split-article .split-text p {
              font-size: 14px;
              line-height: 1.8;
              margin-bottom: 20px;
            }
            @media (max-width: 900px) {
              .split-article {
                grid-template-columns: 1fr;
                padding: 40px 0;
              }
              .split-article h2 {
                margin-bottom: 24px;
              }
              .hc-article h2 {
                font-size: 34px;
              }
            }
            }
          `}</style>
        </section>

        <section className="section" style={{ textAlign: "center", paddingBottom: 0 }}>
          <a className="text-link" href="/inspirations#janvier">
            Retrouver les inspirations de la saison
          </a>
        </section>

        <section className="festival-context">
          <div>
            <p className="eyebrow">LE REGARD INDEORA</p>
            <h2>Le désert, au-delà de l&apos;événement.</h2>
            <p>La rencontre peut se prolonger dans les villages et les paysages autour de Jaisalmer. Nous gardons du temps pour la ville et ses patrimoines.</p>
          </div>
          <aside>
            <p className="eyebrow">POUR BIEN LE VIVRE</p>
            <p>Le programme officiel, la fréquentation et les disponibilités guident les réservations. Le type de nuit dans le désert, les sanitaires et les transports doivent être clairement précisés.</p>
            <a className="text-link" href="/creer-mon-voyage?envie=desert-festival">
              Imaginer mon voyage autour de cette fête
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
              "/creer-mon-voyage?envie=Le%20d%C3%A9sert%20se%20met%20%C3%A0%20chanter"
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
