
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
            <span>
              Ahmedabad, le ciel en fête — voyage autour des festivals en Inde
            </span>
          </nav>

          <img
            src="/artisan-reference-opt-946.webp"
            alt="Travail d’impression textile, illustration des couleurs et savoir-faire indiens"
            width={946}
            height={570}
            decoding="async"
            fetchPriority="high"
            srcSet="/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"
            sizes="100vw"
          />

          <div className="hero-page-copy">
            <p className="eyebrow">
              INSPIRATIONS · FÊTES ET CULTURES DE L’INDE
            </p>

            <h1>Ahmedabad, le ciel en fête</h1>

            <p>
              Les cerfs-volants transforment le ciel d’Ahmedabad autour
              d’Uttarayan. Le regard se porte vers les toits, les ateliers
              et les gestes de ceux qui préparent la fête.
            </p>
          </div>

          <figcaption className="page-hero-caption">
            ILLUSTRATION · COULEURS ET TRADITIONS
          </figcaption>
        </section>

        <section className="festival-guide-intro">
          <div className="fgi-container">
            <p className="eyebrow">COMPRENDRE AVANT DE PARTIR</p>
            <h2>Uttarayan : les repères essentiels</h2>
            <p className="fgi-description">
              Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.
            </p>
            
            <div className="fgi-facts">
              <div className="fgi-fact">
                <span className="fgi-label">Période habituelle</span>
                <span className="fgi-value">Autour du 14 janvier</span>
              </div>
              <div className="fgi-fact">
                <span className="fgi-label">Régions à découvrir</span>
                <span className="fgi-value">Ahmedabad et Gujarat</span>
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
            <strong>Janvier</strong>
          </div>
          <div>
            <span>OÙ VOYAGER</span>
            <strong>Gujarat</strong>
          </div>
          <div>
            <span>À PRÉVOIR</span>
            <strong>Dates à confirmer pour votre année</strong>
          </div>
        </div>
        <section className="cv-content-sections">
          <div className="hc-container">
            <article id="origines" className="hc-article">
              <p className="eyebrow">UTTARAYAN</p>
              <h2>Le nom, les origines et les récits.</h2>
              <p>Uttarayan renvoie au mouvement apparent du Soleil vers le nord dans la tradition du calendrier indien. Au Gujarat, la fête est liée à Makar Sankranti, le passage du Soleil dans le signe de Makara. Ce repère saisonnier accompagne le temps des récoltes et le retour de journées plus lumineuses. Il ne faut pas le confondre avec la date astronomique actuelle du solstice d&apos;hiver.</p>
              <p>La coutume des cerfs-volants transforme cette transition en une fête collective. L&apos;International Kite Festival d&apos;Ahmedabad, organisé depuis 1989, est un événement contemporain qui donne une dimension internationale à la tradition. Les jeux sur les toits, la fête familiale d&apos;Uttarayan et le programme officiel du festival sont liés, mais ne constituent pas un seul et même événement.</p>
            </article>

            <hr className="hc-divider" />

            <article id="quand" className="hc-article">
              <p className="eyebrow">UTTARAYAN</p>
              <h2>Quand la fête a-t-elle lieu ?</h2>
              <p>Uttarayan se célèbre habituellement autour du 14 janvier ; les festivités peuvent se prolonger le lendemain. Contrairement aux fêtes de pleine lune, ce repère solaire varie peu dans le calendrier civil. Le festival international dispose toutefois de dates et de sites propres, annoncés chaque année par Gujarat Tourism. Vérifiez cette programmation avant d&apos;organiser un déplacement.</p>
            </article>
            <hr className="hc-divider" />

            <article id="traditions" className="hc-article">
              <p className="eyebrow">UTTARAYAN</p>
              <h2>Ce que l&apos;on peut voir et comprendre.</h2>
              <figure className="hc-figure">
                <img src="/festival-uttarayan-960.webp" alt="Cerfs-volants au festival international de 2012, sur les rives de la Sabarmati à Ahmedabad." />
                <figcaption>
                  Cerfs-volants au festival international de 2012, sur les rives de la Sabarmati à Ahmedabad.<br />
                  <a href="#" target="_blank" rel="noopener noreferrer">wedstories.studio</a> · <a href="#" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a> · WebP, sans recadrage.
                </figcaption>
              </figure>
              <p>On peut découvrir des ateliers de fabrication, des marchés de papier et de bobines, puis des cerfs-volants traditionnels ou de grandes créations internationales. Sur les toits, des groupes cherchent à maintenir leurs cerfs-volants en vol et, dans certains jeux, à couper le fil adverse. Le festival officiel présente aussi des démonstrations et des stands. La visite d&apos;une terrasse privée exige une invitation et un accès sûr.</p>
            </article>

            <hr className="hc-divider" />

            <article id="importance" className="hc-article">
              <p className="eyebrow">UTTARAYAN</p>
              <h2>Pourquoi cette fête compte.</h2>
              <p>La fête donne à voir la relation entre espace urbain, artisanat et vie familiale. Les toits deviennent des lieux de rencontre ; la préparation est parfois aussi intéressante que le jour principal. Comprendre comment le papier est équilibré, comment le vent est lu et comment un geste s&apos;apprend rend l&apos;expérience plus riche qu&apos;une simple photographie du ciel.</p>
            </article>

            <hr className="hc-divider" />

            <article id="saveurs" className="hc-article">
              <p className="eyebrow">UTTARAYAN</p>
              <h2>Les saveurs et les moments de partage.</h2>
              <p>L&apos;undhiyu, mélange de légumes de saison, et les jalebis sont souvent associés à Uttarayan au Gujarat. Une pause gourmande aide à découvrir les habitudes hivernales de la région. Les repas sur les terrasses appartiennent à la vie des familles : on peut les partager si l&apos;on est invité, sans traiter une maison comme une attraction publique.</p>
            </article>

            <hr className="hc-divider" />

            <article id="le-deroulement" className="hc-article">
              <p className="eyebrow">UTTARAYAN</p>
              <h2>Du calendrier solaire au ciel des villes</h2>
              <p className="hc-subtitle">Uttarayan et Makar Sankranti</p>
              <p>Uttarayan renvoie au mouvement du soleil vers le nord dans la tradition indienne. La célébration gujaratie est liée à Makar Sankranti, repère du calendrier solaire autour du 14 janvier. Elle appartient à une famille de fêtes saisonnières : ailleurs, Pongal ou d&apos;autres célébrations des récoltes ont des rites et des cuisines différents. Le même moment de l&apos;année n&apos;implique donc pas une fête identique dans tous les États.</p>
              <p className="hc-subtitle">Une fête populaire et un événement organisé</p>
              <p>Les cerfs-volants des habitants et l&apos;International Kite Festival constituent deux expériences distinctes. Les premiers animent les terrasses et les quartiers ; le second réunit des créations et des participants dans un cadre programmé. Le calendrier officiel peut couvrir plusieurs jours et plusieurs lieux. Vérifiez le programme de l&apos;édition choisie plutôt que de supposer que tout se déroule le 14 janvier.</p>
              <p className="hc-subtitle">Avant le décollage</p>
              <p>Le voyage peut commencer par les marchés de cerfs-volants : couleurs du papier, baguettes légères, bobines et choix des modèles. S&apos;arrêter devant un atelier donne du sens aux formes vues ensuite dans le ciel. Il ne s&apos;agit pas seulement d&apos;un objet décoratif : son équilibre et sa légèreté déterminent sa façon de voler. Demandez avant de photographier un artisan ou d&apos;entrer dans son espace de travail.</p>
            </article>

            <hr className="hc-divider" />

            <article id="les-lieux" className="hc-article">
              <p className="eyebrow">UTTARAYAN</p>
              <h2>Comment vivre la journée à Ahmedabad</h2>
              <p className="hc-subtitle">Choisir son point de vue</p>
              <p>Un espace officiel permet de regarder les grands modèles sans monter sur un toit. Une terrasse privée donne un aperçu plus intime, mais nécessite une invitation, un accès sûr et des rebords protégés. Elle ne doit jamais être considérée comme ouverte au public. Avec des enfants ou une mobilité réduite, privilégiez un lieu accessible et vérifiez la possibilité de s&apos;asseoir et de sortir facilement.</p>
              <p className="hc-subtitle">Garder du temps pour la vieille ville</p>
              <p>Associer la fête à une promenade dans les quartiers anciens aide à comprendre Ahmedabad au-delà de l&apos;événement. Les maisons, les ruelles et les activités quotidiennes restent le cadre réel de la célébration. Préparez une balade courte avec un guide local, puis une pause à l&apos;écart du bruit. La lumière, le vent et l&apos;affluence influencent ce que l&apos;on peut observer.</p>
            </article>

            <hr className="hc-divider" />

            <article id="reperes-pratiques" className="hc-article">
              <p className="eyebrow">UTTARAYAN</p>
              <h2>Saveurs et gestes à connaître</h2>
              <p className="hc-subtitle">Un repas d&apos;hiver</p>
              <p>L&apos;undhiyu, préparation gujaratie de légumes d&apos;hiver, et les jalebi figurent parmi les saveurs associées à cette période. Les douceurs au sésame et au jaggery rappellent également les fêtes de janvier. Plutôt que de chercher un menu prétendument unique, demandez à votre hôte ce qu&apos;il prépare habituellement et pourquoi : les habitudes familiales font partie de l&apos;intérêt de la visite.</p>
              <p className="hc-subtitle">Peut-on essayer de faire voler un cerf-volant ?</p>
              <p>Oui, dans un espace adapté et avec du matériel sûr. Évitez les fils métalliques ou coupants : ils peuvent blesser les personnes et les oiseaux. Ne courez pas après un cerf-volant tombé dans la circulation et ne vous approchez pas du bord d&apos;un toit pour récupérer un fil. Le plaisir de participer ne dépend pas d&apos;une compétition ; apprendre un geste avec un habitant suffit souvent.</p>
            </article>

            <hr className="hc-divider" />

            <article id="votre-visite" className="hc-article">
              <p className="eyebrow">UTTARAYAN</p>
              <h2>Vivre la fête à votre rythme.</h2>
              <p>À Ahmedabad, combinez une visite de marché ou d&apos;atelier avec un temps d&apos;observation au site officiel. Réservez une autre demi-journée pour la vieille ville, afin de ne pas réduire votre séjour à l&apos;événement. Un cadre public aménagé convient mieux qu&apos;un toit non protégé pour les enfants ou les personnes peu à l&apos;aise avec la hauteur.</p>
              <p>Évitez les fils métalliques et les fils synthétiques abrasifs, dangereux pour les personnes et les oiseaux. Ne ramassez pas un fil près d&apos;une route ou d&apos;un câble électrique. L&apos;accès à une zone de vol ou à une terrasse n&apos;est pas garanti par la présence au festival : choisissez un point de vue autorisé, demandez avant de photographier les familles et conservez du temps pour les déplacements.</p>
            </article>

            <hr className="hc-divider" />

            <article id="sources-officielles" className="hc-article">
              <p className="eyebrow">POUR ALLER PLUS LOIN</p>
              <h2>Sources officielles et informations utiles.</h2>
              <p>Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l&apos;année suivante. Les liens s&apos;ouvrent dans un nouvel onglet.</p>
              <ul className="hc-links">
                <li><a href="#" target="_blank" rel="noopener noreferrer">Gujarat Tourism · International Kite Festival</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer">Site officiel · programme du festival</a></li>
              </ul>
            </article>

            <hr className="hc-divider" />

            <article id="lecture-2" className="hc-article split-article">
              <h2>Un voyage, pas seulement un événement.</h2>
              <div className="split-text">
                <p>Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l&apos;inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.</p>
                <p>Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.</p>
              </div>
            </article>
                        <hr className="hc-divider" />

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
              font-size: 11px;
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
            .hc-article p {
              font-size: 16px;
              line-height: 1.9;
              color: #555d55;
              max-width: 900px;
              margin-top: 0;
              margin-bottom: 24px;
            }
            .hc-article p:last-child {
              margin-bottom: 0;
            }
            .hc-article p.hc-subtitle {
              color: #242727;
              margin-top: 32px;
              margin-bottom: 8px;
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
          `}</style>
        </section>

        <section className="section">
          <a className="text-link" href="/inspirations#janvier">
            Retrouver les inspirations de la saison
          </a>
        </section>

        <section className="festival-context" id="lecture-3">
          <div>
            <p className="eyebrow">LE REGARD INDEORA</p>

            <h2>Regarder aussi les coulisses.</h2>

            <p>
              Les ateliers et les marchés racontent autant la fête
              que le ciel d’Ahmedabad. Une promenade dans les quartiers
              anciens permet de comprendre cette préparation.
            </p>
          </div>

          <aside>
            <p className="eyebrow">POUR BIEN LE VIVRE</p>

            <p>
              Une découverte depuis une terrasse ou une rencontre
              dans un atelier se confirme avec les personnes concernées.
              Nous ne présentons pas les espaces privés comme des
              accès acquis.
            </p>

            <a
              className="text-link"
              href="/creer-mon-voyage?envie=cerfs-volants"
            >
              Imaginer mon voyage autour de cette fête
            </a>
          </aside>
        </section>

        <section className="page-cta section">
          <p className="eyebrow">LA SUITE S’ÉCRIT AVEC VOUS</p>

          <h2>Et si nous en parlions ?</h2>

          <p>
            Un premier échange en français pour imaginer les étapes,
            les rencontres et le rythme qui vous ressemblent.
          </p>

          <a
            className="button gold"
            href="/creer-mon-voyage?envie=Ahmedabad,%20le%20ciel%20en%20f%C3%AAte"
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
                Chaque itinéraire est conçu autour de vos centres d’intérêt,
                de votre style de voyage et de votre rythme.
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
                Notre équipe est disponible à tout moment durant votre
                voyage pour vous garantir une expérience fluide et
                sans souci.
              </p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
