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
                "Holi, le printemps en couleurs — voyage autour des festivals en Inde"
              }
            </span>
          </nav>
          <img
            src={"/holi-opt-1600.webp"}
            alt={"Holi, le printemps en couleurs"}
            width={"1920"}
            height={"1280"}
            decoding={"async"}
            fetchPriority={"high"}
            srcSet={
              "/holi-opt-480.webp 480w, /holi-opt-960.webp 960w, /holi-opt-1600.webp 1600w"
            }
            sizes={"100vw"}
          />
          <div>
            <p className={"eyebrow"}>
              {"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE"}
            </p>
            <h1>{"Holi, le printemps en couleurs"}</h1>
            <p>
              {
                "La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations."
              }
            </p>
          </div>
        </section>
        <section className={"postage-strip"} aria-label={"Notre signature"}>
          <div className={"postage-copy"}>
            <p className={"eyebrow"}>{"VOYAGER AUTREMENT"}</p>
            <h2>{"L’Inde commence là où les itinéraires s’arrêtent."}</h2>
            <p>
              {
                "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
              }
            </p>
          </div>
          <div
            className={"postage-seal original-indeora-stamp"}
            aria-hidden={"true"}
          ></div>
        </section>
       
        <section className="festival-guide-intro section">
          <div className="fgi-container">
            <p className="eyebrow">COMPRENDRE AVANT DE PARTIR</p>
            <h2>Holi : les repères essentiels</h2>
            <p className="fgi-description">Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.</p>
            
            <div className="fgi-facts">
              <div className="fgi-fact">
                <span className="fgi-label">Période habituelle</span>
                <span className="fgi-value">Février–mars</span>
              </div>
              <div className="fgi-fact">
                <span className="fgi-label">Régions à découvrir</span>
                <span className="fgi-value">Rajasthan, Braj et Inde du Nord</span>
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
              max-width: 1200px;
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
              max-width: 1200px;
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
            <strong>Février–mars</strong>
          </div>
          <div>
            <span>OÙ VOYAGER</span>
            <strong>Rajasthan & Inde du Nord</strong>
          </div>
          <div>
            <span>À PRÉVOIR</span>
            <strong>Dates à confirmer pour votre année</strong>
          </div>
        </div>
        <section className="holi-content-sections">
          <div className="hc-container">
            <article id="origines" className="hc-article">
              <p className="eyebrow">HOLI</p>
              <h2>Le nom, les origines et les récits.</h2>
              <p>Holi est une fête hindoue du printemps, connue pour les poudres colorées échangées entre proches. Son nom est traditionnellement rapproché de Holika. Dans un récit largement transmis, le roi Hiranyakashipu exige que son fils Prahlad renonce à sa dévotion envers Vishnu. Holika tente de le détruire dans un feu : Prahlad survit, tandis qu&apos;elle périt. Ce récit religieux exprime la victoire de la foi et du bien sur l&apos;abus de pouvoir ; ce n&apos;est pas un événement historique daté.</p>
              <p>Dans le Braj, autour de Mathura et de Vrindavan, les célébrations évoquent aussi Krishna et Radha. Les jeux de couleurs y prennent une dimension affective et dévotionnelle. Plusieurs traditions se rencontrent donc sous un même nom : raconter Holi uniquement comme une bataille de poudre ferait oublier ses récits, son caractère saisonnier et ses liens familiaux.</p>
            </article>

            <hr className="hc-divider" />

            <article id="quand" className="hc-article">
              <p className="eyebrow">HOLI</p>
              <h2>Quand la fête a-t-elle lieu ?</h2>
              <p>Holi suit le calendrier lunaire, autour de la pleine lune du mois de Phalguna, généralement en février ou mars. Le feu de Holika Dahan précède le jour principal des couleurs. Dans le Braj, certains événements commencent bien avant celui-ci et possèdent leur propre calendrier. Il faut choisir la date d&apos;une célébration précise, et pas seulement celle du jour férié national.</p>
            </article>

            <hr className="hc-divider" />

            <article id="traditions" className="hc-article">
              <p className="eyebrow">HOLI</p>
              <h2>Ce que l&apos;on peut voir et comprendre.</h2>
              <figure className="hc-figure">
                <img src="/holi-opt-960.webp" alt="Holi : une célébration de couleurs et de rencontres" loading="lazy" />
                <figcaption>Holi : une célébration de couleurs et de rencontres. <a href="#">Imghosh anjan</a> · <a href="#">CC BY-SA 4.0</a> · WebP, sans recadrage.</figcaption>
              </figure>
              <p>La veille, les feux rassemblent les habitants autour de Holika Dahan. Le lendemain, le gulal, poudre colorée, les jeux d&apos;eau et la musique donnent à la fête une autre énergie. Selon le lieu, on observe des chants de temple, des rencontres de voisinage ou des rassemblements publics. Les coutumes du Braj diffèrent d&apos;une célébration dans une famille du Rajasthan : on ne retrouve pas tous les rites partout.</p>
            </article>

            <hr className="hc-divider" />

            <article id="importance" className="hc-article">
              <p className="eyebrow">HOLI</p>
              <h2>Pourquoi cette fête compte.</h2>
              <p>Le renouveau du printemps rejoint l&apos;idée de se retrouver et de laisser derrière soi les tensions du passé. Pour le visiteur, l&apos;intérêt est de comprendre à qui les gestes s&apos;adressent : une couleur sur le visage peut accompagner une salutation, un jeu entre amis ou un moment de dévotion. La fête permet de découvrir une sociabilité, au-delà des images spectaculaires.</p>
            </article>

            <hr className="hc-divider" />

            <article id="saveurs" className="hc-article">
              <p className="eyebrow">HOLI</p>
              <h2>Les saveurs et les moments de partage.</h2>
              <p>Les gujiyas, petits chaussons sucrés, et le thandai, boisson aux fruits secs et aux épices, font partie des saveurs associées à Holi dans le Nord. Les recettes changent selon les familles. Demandez la composition du thandai : certaines versions contiennent du bhang, une préparation à base de cannabis. Un atelier de pâtisserie ou une dégustation sans bhang permet de découvrir la fête autrement.</p>
            </article>

            <hr className="hc-divider" />

            <article id="le-deroulement" className="hc-article">
              <p className="eyebrow">HOLI</p>
              <h2>Les deux temps de Holi</h2>
              <p className="hc-subtitle">Avant les couleurs : Holika Dahan</p>
              <p>Le feu de la veille donne un sens au lendemain. Il renvoie au récit de Prahlad, enfant fidèle à Vishnu malgré les menaces de son père, et de Holika, dont la protection contre le feu ne la sauve pas. Dans cette tradition, la dévotion triomphe de l&apos;arrogance. Observer le rassemblement avec un guide permet de comprendre les offrandes et les gestes, sans se placer au milieu du rite.</p>
              <p className="hc-subtitle">Le lendemain : se retrouver</p>
              <p>Le jour des couleurs, l&apos;espace ordinaire change : voisins, proches et amis se saluent autrement. Il est possible de partager la fête sans entrer dans un grand rassemblement. Une cour, un jardin ou une rencontre préparée conviennent mieux aux personnes qui souhaitent comprendre les coutumes et garder un moment calme. La participation reste un choix : on demande avant de toucher le visage ou de lancer de l&apos;eau.</p>
              <p className="hc-subtitle">Après la fête : retrouver la ville</p>
              <p>Ne prévoyez pas une succession de visites de monuments immédiatement après les couleurs. Laissez un temps pour vous laver, vous reposer et changer de vêtements. Les circulations et les ouvertures peuvent être différentes ce jour-là. Le voyage gagne à inclure la préparation et le lendemain : les conversations sur la fête éclairent souvent ce que l&apos;on vient de voir.</p>
            </article>

            <hr className="hc-divider" />

            <article id="les-lieux" className="hc-article">
              <p className="eyebrow">HOLI</p>
              <h2>Une fête, plusieurs régions</h2>
              <p className="hc-subtitle">Mathura et Vrindavan</p>
              <p>Le Braj est associé à l&apos;enfance et aux récits de Krishna. Les temples et les villages ont leurs propres célébrations : chants, fleurs, couleurs et rassemblements peuvent se succéder sur plusieurs jours. Barsana est connue pour Lathmar Holi, une tradition de jeu rituel qui ne ressemble pas à une simple fête de rue. Les foules y sont importantes ; choisir le lieu exact compte autant que choisir la date.</p>
              <p className="hc-subtitle">Rajasthan et Bengale</p>
              <p>Au Rajasthan, une expérience avec des habitants permet de découvrir les préparatifs et les salutations sans réduire Holi à la photographie. Au Bengale, Dol et certaines fêtes du printemps donnent une place particulière aux chants et à la dévotion. Ces variantes ne sont pas interchangeables : demandez quel événement sera réellement accessible, à quel moment et avec quel accompagnement.</p>
            </article>

            <hr className="hc-divider" />

            <article id="reperes-pratiques" className="hc-article">
              <p className="eyebrow">HOLI</p>
              <h2>Les mots et les questions de la fête</h2>
              <p className="hc-subtitle">Gulal, gujiya, thandai</p>
              <p>Gulal désigne la poudre colorée ; gujiya, un chausson sucré fréquent dans les célébrations du Nord ; thandai, une boisson à base de lait, de fruits à coque et d&apos;épices. Demandez une version sans bhang, car certaines préparations en contiennent. Les recettes varient et les produits laitiers nécessitent les mêmes précautions alimentaires que durant le reste du voyage.</p>
              <p className="hc-subtitle">Peut-on venir avec des enfants ?</p>
              <p>Une rencontre privée ou un petit événement organisé est généralement plus facile à adapter qu&apos;une foule dense. Avant de choisir, précisez les âges, la tolérance au bruit et le souhait de participer ou seulement regarder. Prévoyez un lieu où se retirer, protégez les yeux et les appareils, et évitez de tester des poudres dont la composition est inconnue.</p>
            </article>

            <hr className="hc-divider" />

            <article id="votre-visite" className="hc-article">
              <p className="eyebrow">HOLI</p>
              <h2>Vivre la fête à votre rythme.</h2>
              <p>Choisissez entre un petit groupe, une rencontre préparée et un événement public selon votre aisance avec les couleurs, l&apos;eau et la foule. Le Rajasthan permet d&apos;associer la fête à Jaipur, aux villages et aux ateliers ; Mathura et Vrindavan conviennent surtout à un voyage centré sur les traditions du Braj. Une invitation dans une maison se prépare avec l&apos;accord de ses habitants : elle ne constitue pas un accès automatique.</p>
              <p>Prévoyez une tenue que les pigments peuvent marquer, protégez votre téléphone et demandez avant de colorer ou de photographier quelqu&apos;un. Gardez une possibilité de rester à l&apos;écart. Le plus agréable est souvent d&apos;observer les préparatifs, de comprendre le feu de la veille, puis de choisir une célébration accompagnée plutôt que de multiplier les lieux dans la même journée.</p>
            </article>

            <hr className="hc-divider" />

            <article id="sources-officielles" className="hc-article">
              <p className="eyebrow">POUR ALLER PLUS LOIN</p>
              <h2>Sources officielles et informations utiles.</h2>
              <p>Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l&apos;année suivante. Les liens s&apos;ouvrent dans un nouvel onglet.</p>
              <ul className="hc-links">
                <li><a href="#" target="_blank" rel="noopener noreferrer">Incredible India · traditions de Holi</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer">Rajasthan Tourism · fêtes et festivals</a></li>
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
          </div>
          <style>{`
            .holi-content-sections {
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
        <section className={"section"}>
          <a className={"text-link"} href={"/inspirations#janvier"}>
            {"Retrouver les inspirations de la saison"}
          </a>
        </section>
        <section className={"festival-context"} id={"lecture-3"}>
          <div>
            <p className={"eyebrow"}>{"LE REGARD INDEORA"}</p>
            <h2>{"Choisir sa façon de célébrer."}</h2>
            <p>
              {
                "Dans une ville, en petit comité ou avec une rencontre préparée : la même fête peut se vivre de plusieurs façons. Nous discutons de votre aisance avec les couleurs, l’eau et l’affluence avant de choisir le cadre."
              }
            </p>
          </div>
          <aside>
            <p className={"eyebrow"}>{"POUR BIEN LE VIVRE"}</p>
            <p>
              {
                "Prévoir une tenue que les couleurs peuvent marquer, protéger le matériel photographique et conserver la possibilité de rester à l’écart. Le programme privilégie un accompagnement et des temps de pause."
              }
            </p>
            <a className={"text-link"} href={"/creer-mon-voyage?envie=holi"}>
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
              "/creer-mon-voyage?envie=Holi,%20le%20printemps%20en%20couleurs"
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
