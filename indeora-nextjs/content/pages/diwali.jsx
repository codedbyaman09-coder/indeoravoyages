export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">Aller au contenu</a>
      <main id="main-content">
        <section className="page-hero">
          <nav className="hero-breadcrumbs" aria-label="Fil d'Ariane">
            <a href="/">Accueil</a>
            <span>/</span>
            <span>Diwali, une Inde de lumière — voyage autour des festivals en Inde</span>
          </nav>
          
          <img 
            src="/varanasi-opt-1600.webp" 
            alt="Diwali, une Inde de lumière" 
            width="1936" 
            height="1288" 
            decoding="async" 
            fetchPriority="high" 
            srcSet="/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w" 
            sizes="100vw" 
          />
          
          <div>
            <p className="eyebrow">INSPIRATIONS · FÊTES ET CULTURES DE L’INDE</p>
            <h1>Diwali, une Inde de lumière</h1>
            <p>La fête des lumières se déploie dans les maisons, les rues et les lieux de pratique. Ses traditions varient selon les régions.</p>
          </div>
        </section>

        <section className="postage-strip" aria-label="Notre signature">
          <div className="postage-copy">
            <p className="eyebrow">VOYAGER AUTREMENT</p>
            <h2>L&apos;Inde commence là où les itinéraires s&apos;arrêtent.</h2>
            <p>Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.</p>
          </div>
          <div className="postage-seal original-indeora-stamp" aria-hidden="true"></div>
        </section>


        <section className="festival-guide-intro">
          <div className="fgi-header">
            <p className="eyebrow">COMPRENDRE AVANT DE PARTIR</p>
            <h2>Diwali / Deepavali : les repères essentiels</h2>
            <p className="fgi-subtext">
              Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.
            </p>
          </div>
          
          <div className="fgi-facts">
            <div className="fact-item">
              <span className="fact-label">Période habituelle</span>
              <strong className="fact-value">Octobre–novembre</strong>
            </div>
            <div className="fact-item">
              <span className="fact-label">Régions à découvrir</span>
              <strong className="fact-value">Plusieurs régions de l&apos;Inde</strong>
            </div>
            <div className="fact-item">
              <span className="fact-label">Avant de réserver</span>
              <strong className="fact-value">Vérifier la date, les accès et le programme de votre année avec l&apos;organisateur.</strong>
            </div>
          </div>

          <nav className="fgi-nav" aria-label="Sommaire de cette page">
            <span className="nav-label">DANS CETTE PAGE</span>
            <div className="nav-links">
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
            </div>
          </nav>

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
              border-bottom: 1px solid #e3e3da;
              padding: 24px 0;
              display: flex;
              align-items: flex-start;
              gap: 20px;
            }
            .nav-label {
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 1.5px;
              text-transform: uppercase;
              color: #8c734b;
              white-space: nowrap;
              margin-top: 4px;
            }
            .nav-links {
              display: flex;
              flex-wrap: wrap;
              gap: 12px 14px;
            }
            .nav-links a {
              font-size: 14.5px;
              color: #242727;
              text-decoration: none;
              white-space: nowrap;
            }
            .nav-links a:hover {
              color: #8c734b;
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
            <strong>Octobre–novembre</strong>
          </div>
          <div>
            <span>OÙ VOYAGER</span>
            <strong>Plusieurs régions de l&apos;Inde</strong>
          </div>
          <div>
            <span>À PRÉVOIR</span>
            <strong>Dates à confirmer pour votre année</strong>
          </div>
        </div>

        <div className="cv-content-sections">
          <div className="hc-container">
            <article id="origines" className="hc-article">
              <p className="eyebrow">DIWALI / DEEPAVALI</p>
              <h2>Le nom, les origines et les récits.</h2>
              <p>Deepavali signifie « rangée de lampes » ; Diwali est une forme courante de ce nom. La fête exprime la lumière face à l&apos;obscurité et le renouveau. Dans le Nord, un récit central est le retour de Rama, Sita et Lakshmana à Ayodhya après l&apos;exil et la victoire sur Ravana. Des lampes éclairent symboliquement leur accueil. Ce récit appartient au Ramayana et à la tradition religieuse.</p>
              <p>D&apos;autres traditions associent la période à Lakshmi, déesse de la prospérité, ou à la victoire de Krishna sur Narakasura. Les Jaïns commémorent le nirvana de Mahavira ; les Sikhs célèbrent Bandi Chhor Divas en mémoire de Guru Hargobind. La période rassemble donc plusieurs significations : parler d&apos;une seule histoire valable dans toutes les familles serait réducteur.</p>
            </article>

            <hr className="hc-divider" />

            <article id="quand" className="hc-article">
              <p className="eyebrow">DIWALI / DEEPAVALI</p>
              <h2>Quand la fête a-t-elle lieu ?</h2>
              <p>Diwali suit le calendrier lunaire, généralement en octobre ou novembre, autour de la nouvelle lune de Kartik. Les pratiques s&apos;étendent souvent sur plusieurs jours, mais leur ordre et leurs noms varient selon les régions. À Varanasi, Dev Deepavali est une autre célébration, environ quinze jours plus tard, à la pleine lune : les deux dates ne sont pas interchangeables.</p>
            </article>

            <hr className="hc-divider" />

            <article id="traditions" className="hc-article">
              <p className="eyebrow">DIWALI / DEEPAVALI</p>
              <h2>Ce que l&apos;on peut voir et comprendre.</h2>
              
              <figure className="hc-figure">
                <img 
                  src="/festival-diwali-960.webp" 
                  alt="Lampes diya allumées pour Diwali." 
                  width="960" 
                  height="640" 
                  decoding="async" 
                  loading="lazy"
                />
                <figcaption>Lampes diya allumées pour Diwali. <u>PilotChicago</u> · <u>CC BY-SA 4.0</u> · WebP, sans recadrage.</figcaption>
              </figure>

              <p>Les diyas, lampes en terre cuite, les rangolis et les décorations accompagnent les préparatifs. Les marchés s&apos;animent et des familles rendent hommage à Lakshmi. Les rues illuminées sont visibles publiquement ; une cérémonie dans une maison exige une invitation. Les feux d&apos;artifice dépendent des usages et des règles locales : ils ne doivent pas être promis comme une prestation systématique.</p>
            </article>

            <hr className="hc-divider" />

            <article id="importance" className="hc-article">
              <p className="eyebrow">DIWALI / DEEPAVALI</p>
              <h2>Pourquoi cette fête compte.</h2>
              <p>La fête relie l&apos;espoir de prospérité à la gratitude et aux retrouvailles. Observer un potier préparer des lampes ou expliquer un rangoli permet de découvrir le travail derrière la lumière. Une fête intime peut être aussi forte qu&apos;une grande illumination. Le voyage gagne à respecter le temps des familles, qui reçoivent leurs proches avant de recevoir des visiteurs.</p>
            </article>

            <hr className="hc-divider" />

            <article id="saveurs" className="hc-article">
              <p className="eyebrow">DIWALI / DEEPAVALI</p>
              <h2>Les saveurs et les moments de partage.</h2>
              <p>Les mithais, douceurs offertes et échangées, occupent une place importante. Les recettes dépendent de la région et de la maison. Une dégustation choisie peut présenter quelques textures et ingrédients sans chercher à tout goûter. Signalez les allergies aux fruits à coque et aux produits laitiers ; un cadeau gourmand se choisit aussi selon les habitudes de la famille qui le reçoit.</p>
            </article>

            <hr className="hc-divider" />

            <article id="le-deroulement" className="hc-article">
              <p className="eyebrow">DIWALI / DEEPAVALI</p>
              <h2>Une lumière, plusieurs récits</h2>
              
              <h3>Le sens de Deepavali</h3>
              <p>Deepavali évoque une rangée de lampes. Les diyas, petites lampes souvent en terre cuite, donnent à la fête son image la plus connue. La lumière n&apos;est pas seulement une décoration : elle accompagne des gestes religieux et familiaux. Le nettoyage des maisons, les achats et les préparatifs comptent également. Pour comprendre la fête, il est utile de voir ce qui précède la soirée illuminée.</p>

              <h3>Rama, Lakshmi et d&apos;autres traditions</h3>
              <p>Dans une tradition importante du Nord, Diwali rappelle le retour de Rama à Ayodhya après son exil et la victoire sur Ravana. La vénération de Lakshmi, associée à la prospérité, tient aussi une place majeure. D&apos;autres régions mettent en avant d&apos;autres récits. Les traditions jaïnes et sikhes donnent à cette période des significations propres ; il serait inexact de raconter une seule histoire valable pour tous.</p>

              <h3>Une saison de fête, pas seulement une nuit</h3>
              <p>Dhanteras, Naraka Chaturdashi, la soirée principale, Govardhan Puja et Bhai Dooj font partie de séquences suivies dans plusieurs régions. Leurs dates, leur ordre vécu et leur importance peuvent varier. La journée principale ne résume donc pas l&apos;ensemble. Vérifiez le calendrier de votre lieu de séjour et les manifestations auxquelles il est possible d&apos;assister, sans annoncer tous les rites dans un seul programme.</p>
            </article>

            <hr className="hc-divider" />

            <article id="les-lieux" className="hc-article">
              <p className="eyebrow">DIWALI / DEEPAVALI</p>
              <h2>Ce que l&apos;on découvre dans la vie locale</h2>
              
              <h3>Marchés et artisans</h3>
              <p>Les marchés de lampes, les tissus et les étals de douceurs montrent une autre face de la fête. Une rencontre avec un potier permet de comprendre l&apos;objet avant de le voir allumé. Les rangoli, dessins réalisés au sol selon les usages locaux, accueillent et embellissent les entrées. Observez sans marcher dessus ; demandez l&apos;accord avant d&apos;entrer dans une maison pour photographier les préparatifs.</p>

              <h3>La soirée dans une famille</h3>
              <p>Une invitation préparée peut permettre de partager un repas et de recevoir une explication des gestes, si les hôtes le souhaitent. Il n&apos;est pas nécessaire de participer à un rite pour être accueilli. Demandez ce qui convient pour la tenue et les petits présents ; les coutumes de table et les attentes varient. La rencontre doit laisser les hôtes vivre leur fête, sans imposer une succession de photographies.</p>
            </article>

            <hr className="hc-divider" />

            <article id="reperes-pratiques" className="hc-article">
              <p className="eyebrow">DIWALI / DEEPAVALI</p>
              <h2>Choisir une expérience confortable</h2>
              
              <h3>Jaipur, une ville ou un village</h3>
              <p>Des rues commerçantes illuminées offrent un cadre différent d&apos;une soirée dans un quartier résidentiel. La meilleure option dépend de votre intérêt : lumière urbaine, artisanat, partage familial ou recueillement. N&apos;annoncez pas un accès à une cérémonie privée sans invitation confirmée. Une sortie courte au bon moment peut être complétée par une journée plus calme et des visites de la ville.</p>

              <h3>Bruit, fumée et déplacements</h3>
              <p>Les pétards et la qualité de l&apos;air peuvent gêner certaines personnes, et les règles locales évoluent. Prévoyez une possibilité de rentrer facilement et une soirée calme si vous êtes sensible au bruit ou à la fumée. Gardez de l&apos;espace entre vous et les lampes, et ne laissez pas un enfant manipuler un feu. Les transports, commerces et monuments peuvent adopter des horaires particuliers pendant la fête.</p>
            </article>

            <hr className="hc-divider" />

            <article id="votre-visite" className="hc-article">
              <p className="eyebrow">DIWALI / DEEPAVALI</p>
              <h2>Vivre la fête à votre rythme.</h2>
              <p>À Jaipur, les marchés éclairés peuvent accompagner un séjour au Rajasthan ; Ayodhya ou Amritsar proposent d&apos;autres lectures de la période. Choisissez un lieu et vérifiez les dates des manifestations officielles. Pour une expérience dans une maison, préparez l&apos;invitation, les attentes et la durée avec vos hôtes. Une visite d&apos;illuminations ne donne pas automatiquement accès à une puja familiale.</p>
              <p>Réservez les hébergements et transports à l&apos;avance, en conservant de la souplesse pour les commerces fermés et les horaires modifiés. Préférez une promenade accompagnée à une soirée trop chargée. Bruit, fumée et affluence peuvent varier : choisissez votre cadre selon votre confort. Une soirée calme autour des lampes reste une façon complète de découvrir la fête.</p>
            </article>

            <hr className="hc-divider" />

            <article id="sources-officielles" className="hc-article">
              <p className="eyebrow">POUR ALLER PLUS LOIN</p>
              <h2>Sources officielles et informations utiles.</h2>
              <p>Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l&apos;année suivante. Les liens s&apos;ouvrent dans un nouvel onglet.</p>
              
              <ul className="hc-sources-list">
                <li>
                  <a href="#" target="_blank" rel="noopener noreferrer">Incredible India · Diwali et ses traditions</a>
                </li>
                <li>
                  <a href="#" target="_blank" rel="noopener noreferrer">Gouvernement indien · récits et significations de Deepavali</a>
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
            .hc-article {
              margin-bottom: 60px;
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

        <section className="section">
          <a className="text-link" href="/inspirations#novembre">
            Retrouver les inspirations de la saison
          </a>
        </section>

        <section className="festival-context">
          <div>
            <p className="eyebrow">LE REGARD INDEORA</p>
            <h2>Une fête, plusieurs traditions.</h2>
            <p>Diwali ne se vit pas de la même façon dans toutes les régions. Le choix de l&apos;étape dépend de l&apos;atmosphère que vous recherchez et du reste de votre itinéraire.</p>
          </div>
          <aside>
            <p className="eyebrow">POUR BIEN LE VIVRE</p>
            <p>Nous vérifions les ouvertures, les trajets et les activités disponibles. Le bruit et l&apos;affluence peuvent être importants ; indiquez-nous vos préférences pour adapter la découverte.</p>
            <a className="text-link" href="/creer-mon-voyage?envie=diwali">
              Imaginer mon voyage autour de cette fête
            </a>
          </aside>
        </section>

        <section className="page-cta section">
          <p className="eyebrow">LA SUITE S’ÉCRIT AVEC VOUS</p>
          <h2>Et si nous en parlions ?</h2>
          <p>
            Un premier échange en français pour imaginer les étapes, les rencontres et le rythme
            qui vous ressemblent.
          </p>
          <a className="button gold" href="/creer-mon-voyage?envie=Diwali,%20une%20Inde%20de%20lumi%C3%A8re">
            Créons votre voyage
          </a>
        </section>

        <section className="why-indeora section" aria-label="Pourquoi voyager avec Indeora">
          <div className="why-heading">
            <div>
              <p className="eyebrow">L’ATTENTION INDEORA</p>
              <h2>Pourquoi voyager <em>avec Indeora ?</em></h2>
            </div>
            <a className="text-link" href="/a-propos">
              Rencontrer notre équipe →
            </a>
          </div>
          <div className="why-grid">
            <article>
              <span className="why-illustration why-illustration-1" aria-hidden="true"></span>
              <h3>Experts locaux</h3>
              <p>Nos spécialistes du voyage connaissent l&apos;Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.</p>
            </article>
            <article>
              <span className="why-illustration why-illustration-2" aria-hidden="true"></span>
              <h3>Voyages sur mesure</h3>
              <p>Chaque itinéraire est conçu autour de vos centres d&apos;intérêt, de votre style de voyage et de votre rythme.</p>
            </article>
            <article>
              <span className="why-illustration why-illustration-3" aria-hidden="true"></span>
              <h3>Guides privés</h3>
              <p>Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.</p>
            </article>
            <article>
              <span className="why-illustration why-illustration-4" aria-hidden="true"></span>
              <h3>Assistance voyage 24h/24 et 7j/7</h3>
              <p>Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.</p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
