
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
              Baisakhi, le Punjab en fête — voyage autour des festivals en Inde
            </span>
          </nav>

          <img
            src="/artisan-reference-opt-946.webp"
            alt="Artisan imprimant un tissu, illustration des savoir-faire indiens"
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

            <h1>Baisakhi, le Punjab en fête</h1>

            <p>
              Une fête liée aux récoltes et à l’histoire sikhe, qui invite
              à découvrir le Punjab et Amritsar avec un regard attentif.
            </p>
          </div>

          <figcaption className="page-hero-caption">
            ILLUSTRATION · SAVOIR-FAIRE INDIENS
          </figcaption>
        </section>
        <section className="festival-guide-intro">
          <div className="fgi-container">
            <p className="eyebrow">COMPRENDRE AVANT DE PARTIR</p>
            <h2>Baisakhi / Vaisakhi : les repères essentiels</h2>
            <p className="fgi-description">
              Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.

            </p>

            <div className="fgi-facts">
              <div className="fgi-fact">
                <span className="fgi-label">Période habituelle</span>
                <span className="fgi-value">Autour du 13–14 avril</span>
              </div>
              <div className="fgi-fact">
                <span className="fgi-label">Régions à découvrir</span>
                <span className="fgi-value">Punjab · Amritsar, Anandpur Sahib, Talwandi Sabo</span>
              </div>
              <div className="fgi-fact">
                <span className="fgi-label">Avant de réserver</span>
                <span className="fgi-value">Vérifier la date, les accès et le programme de votre année avec l’organisateur.</span>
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
              display: flex;
              justify-content: space-between;
              align-items: center;
              gap: 20px;
            }
            .jf-item {
              display: flex;
              flex-direction: column;
              gap: 8px;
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
            <strong>Avril</strong>
          </div>
          <div>
            <span>OÙ VOYAGER</span>
            <strong>Punjab</strong>
          </div>
          <div>
            <span>À PRÉVOIR</span>
            <strong>Dates à confirmer pour votre année</strong>
          </div>
        </div>
        
        <section className="cv-content-sections">
          <div className="hc-container">
            <article id="origines" className="hc-article">
              <p className="eyebrow">BAISAKHI / VAISAKHI</p>
              <h2>Le nom, les origines et les récits.</h2>
              <p>Baisakhi, également écrit Vaisakhi, porte le nom du mois de Vaisakh. La fête accompagne la récolte du blé au Punjab et possède une importance majeure dans l&apos;histoire sikhe. Ces deux dimensions, agricole et religieuse, se croisent sans se confondre : les rassemblements ruraux et les cérémonies d&apos;un gurdwara ne se visitent pas de la même manière.</p>
              <p>À Vaisakhi en 1699, Guru Gobind Singh fonde le Khalsa à Anandpur Sahib. Les Panj Pyare, les « cinq bien-aimés », occupent une place centrale dans le récit de cette institution. Le Khalsa affirme un engagement spirituel et communautaire, associé au service et à la défense de ceux qui subissent l&apos;injustice. Cet événement historique donne à la fête une portée particulière pour les Sikhs.</p>
            </article>

            <hr className="hc-divider" />

            <article id="quand" className="hc-article">
              <p className="eyebrow">BAISAKHI / VAISAKHI</p>
              <h2>Quand la fête a-t-elle lieu ?</h2>
              <p>Vaisakhi se célèbre autour du 13 ou du 14 avril. Les foires, processions et rencontres peuvent s&apos;étendre sur plusieurs jours. Anandpur Sahib, Amritsar et Talwandi Sabo ont chacun leurs usages et leur programme. La date d&apos;une procession locale doit être confirmée séparément de la date principale de la fête.</p>
            </article>

            <hr className="hc-divider" />

            <article id="traditions" className="hc-article">
              <p className="eyebrow">BAISAKHI / VAISAKHI</p>
              <h2>Ce que l&apos;on peut voir et comprendre.</h2>
              <figure className="hc-figure">
                <img src="/festival-baisakhi-960.webp" alt="Danse gidha au Punjab" />
                <figcaption>
                  Danse gidha au Punjab, tradition associée aux célébrations de Baisakhi. <a href="#" target="_blank" rel="noopener noreferrer">Dinesh Kumar bharadwaj</a> · <a href="#" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · WebP, sans recadrage.
                </figcaption>
              </figure>
              <p>Dans les gurdwaras, les visiteurs peuvent entendre le kirtan, chant dévotionnel, et découvrir le langar, repas communautaire. Des Nagar Kirtan, processions accompagnées de chants, peuvent parcourir les rues. Les foires du Punjab présentent aussi des danses comme le bhangra ou le giddha, des marchés et des rencontres rurales. Les activités culturelles varient selon le lieu et ne remplacent pas la signification des cérémonies.</p>
            </article>

            <hr className="hc-divider" />

            <article id="importance" className="hc-article">
              <p className="eyebrow">BAISAKHI / VAISAKHI</p>
              <h2>Pourquoi cette fête compte.</h2>
              <p>La fête relie la gratitude pour la récolte à la mémoire d&apos;une communauté. L&apos;égalité, l&apos;entraide et le seva, service désintéressé, se comprennent notamment à travers les cuisines collectives. Pour un voyageur, observer comment un repas est préparé et servi peut être aussi éclairant qu&apos;une grande procession. Le lieu de culte reste avant tout un espace de pratique.</p>
            </article>

            <hr className="hc-divider" />

            <article id="saveurs" className="hc-article">
              <p className="eyebrow">BAISAKHI / VAISAKHI</p>
              <h2>Les saveurs et les moments de partage.</h2>
              <p>Le langar est un repas végétarien partagé, pas une prestation touristique. On y participe dans le respect des consignes, avec simplicité et sans gaspillage. Une découverte culinaire du Punjab peut se poursuivre ailleurs avec des pains, des légumineuses et des préparations locales. Les recettes et les menus changent : aucune spécialité ne doit être promise pour tous les gurdwaras.</p>
            </article>

            <hr className="hc-divider" />

            <article id="le-deroulement" className="hc-article">
              <p className="eyebrow">BAISAKHI / VAISAKHI</p>
              <h2>Deux histoires se rencontrent au Punjab</h2>
              <p className="hc-subtitle">Le temps des récoltes</p>
              <p>Baisakhi, également écrit Vaisakhi, est lié au mois de Vaisakh et au cycle agricole du Punjab. Pour les familles rurales, les récoltes donnent à la fête une dimension de travail accompli et de partage. Cette signification saisonnière existe à côté de l&apos;importance religieuse : on ne comprend pas la journée si l&apos;on regarde seulement les spectacles ou seulement les cérémonies.</p>

              <p className="hc-subtitle">1699 : la formation du Khalsa</p>
              <p>À Anandpur Sahib, Guru Gobind Singh institua le Khalsa lors de Baisakhi en 1699. La tradition raconte l&apos;appel aux cinq volontaires devenus les Panj Pyare, les « cinq bien-aimés », puis leur initiation. Ce moment est central dans la mémoire sikhe. Il exprime un engagement spirituel et moral, dont l&apos;égalité et le service sont des valeurs essentielles.</p>

              <p className="hc-subtitle">Un lieu de foi vivant</p>
              <p>Un gurdwara est un lieu de rassemblement et de prière où la lecture et le chant des textes sacrés occupent une place importante. Le visiteur peut écouter sans comprendre chaque mot ; quelques explications sur le déroulement rendent la présence plus attentive. Une cérémonie ne se visite pas comme une salle de musée : on laisse la priorité aux pratiquants et l&apos;on respecte les consignes du lieu.</p>
            </article>

            <hr className="hc-divider" />

            <article id="les-lieux" className="hc-article">
              <p className="eyebrow">BAISAKHI / VAISAKHI</p>
              <h2>Amritsar, Anandpur Sahib et le Punjab rural</h2>
              <p className="hc-subtitle">Amritsar et le Harmandir Sahib</p>
              <p>Le Temple d&apos;Or est le nom courant du Harmandir Sahib. Le lieu reste actif tout au long de l&apos;année ; Baisakhi y apporte une affluence particulière. Prévoyez du temps pour l&apos;attente, les espaces de circulation et une observation calme. La découverte peut être complétée par l&apos;histoire de la ville, sans essayer de réunir toutes les visites le jour de la fête.</p>
              
              <p className="hc-subtitle">Anandpur Sahib et les villages</p>
              <p>Anandpur Sahib a une place spécifique dans le récit du Khalsa. Il ne faut pas confondre Baisakhi avec Hola Mohalla, autre célébration sikhe dont le calendrier et les activités diffèrent. Dans les campagnes, une rencontre préparée permet d&apos;aborder les récoltes et les habitudes de table. Les danses ou foires locales ne sont pas garanties partout ; demandez le programme exact.</p>
            </article>

            <hr className="hc-divider" />

            <article id="reperes-pratiques" className="hc-article">
              <p className="eyebrow">BAISAKHI / VAISAKHI</p>
              <h2>Partager sans transformer le rite en spectacle</h2>
              <p className="hc-subtitle">Le langar et la seva</p>
              <p>Le langar est le repas communautaire servi dans les gurdwaras. La seva désigne le service accompli pour les autres. S&apos;asseoir pour un repas, lorsque l&apos;accueil et les conditions le permettent, aide à saisir la dimension concrète de l&apos;égalité. Suivez les indications des bénévoles et ne photographiez pas les convives sans leur accord. Il ne s&apos;agit pas d&apos;un restaurant touristique.</p>

              <p className="hc-subtitle">Comment s&apos;habiller ?</p>
              <p>Couvrez la tête, retirez vos chaussures et suivez les règles de propreté à l&apos;entrée. Choisissez des vêtements qui permettent de vous asseoir confortablement et restent respectueux du lieu. Le tabac et l&apos;alcool n&apos;y ont pas leur place. Un accompagnateur peut expliquer les gestes avant l&apos;arrivée pour que la visite reste simple, sans interrompre les prières par des questions répétées.</p>
            </article>

            <hr className="hc-divider" />

            <article id="votre-visite" className="hc-article">
              <p className="eyebrow">BAISAKHI / VAISAKHI</p>
              <h2>Vivre la fête à votre rythme.</h2>
              <p>Pour une première découverte, choisissez un lieu principal et demandez à un guide d&apos;expliquer les usages avant d&apos;entrer. Amritsar peut être une étape d&apos;un circuit dans le Punjab ; Anandpur Sahib convient à un parcours davantage centré sur l&apos;histoire du Khalsa. Les trajets entre ces lieux exigent de vraies étapes : on ne les assemble pas comme des visites voisines.</p>
              <p>Couvrez votre tête, retirez vos chaussures et suivez les règles d&apos;hygiène et de photographie indiquées. Évitez d&apos;interrompre les fidèles ou le service du repas. Prévoyez du temps, de l&apos;eau et une possibilité de pause en dehors des foules ; ne construisez pas une journée uniquement autour de l&apos;arrivée supposée d&apos;une procession dont le parcours peut évoluer.</p>
            </article>

            <hr className="hc-divider" />

            <article id="sources-officielles" className="hc-article">
              <p className="eyebrow">POUR ALLER PLUS LOIN</p>
              <h2>Sources officielles et informations utiles.</h2>
              <p>Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l&apos;année suivante. Les liens s&apos;ouvrent dans un nouvel onglet.</p>
              
              <ul className="hc-links">
                <li><a href="#" target="_blank" rel="noopener noreferrer">Incredible India · Vaisakhi Mela au Punjab</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer">SGPC · Guru Gobind Singh et la formation du Khalsa</a></li>
              </ul>
            </article>

            <hr className="hc-divider" />

            <article className="split-article">
              <h2>Un voyage, pas seulement un événement.</h2>
              <div className="split-text">
                <p>
                  Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l&apos;inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.
                </p>
                <p>
                  Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.
                </p>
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
          `}</style>
        </section>

        <section className="section">
          <a className="text-link" href="/inspirations#avril">
            Retrouver les inspirations de la saison
          </a>
        </section>

        <section className="festival-context" id="lecture-3">
          <div>
            <p className="eyebrow">LE REGARD INDEORA</p>

            <h2>Découvrir un Punjab vivant.</h2>

            <p>
              La visite ne se limite pas à un rassemblement. La ville
              d’Amritsar, ses quartiers et les traditions sikhes donnent
              du contexte à la fête.
            </p>
          </div>

          <aside>
            <p className="eyebrow">POUR BIEN LE VIVRE</p>

            <p>
              Pour les lieux de pratique, nous préparons les visites dans
              le respect des usages. La tenue, les accès et les conditions
              de photographie sont abordés avec l’accompagnateur.
            </p>

            <a
              className="text-link"
              href="/creer-mon-voyage?envie=baisakhi"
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
            href="/creer-mon-voyage?envie=Baisakhi,%20le%20Punjab%20en%20f%C3%AAte"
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
                Nos spécialistes du voyage connaissent l’Inde sur le bout
                des doigts et conçoivent des itinéraires fondés sur des
                expériences authentiques.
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
