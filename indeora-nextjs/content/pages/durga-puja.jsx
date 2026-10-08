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
            <span>Kolkata, l’énergie de Durga Puja — voyage autour des festivals en Inde</span>
          </nav>
          <img
            src="/varanasi-opt-1600.webp"
            alt="Les ghats de Varanasi, illustration d’une étape au bord du Gange"
            width="1936"
            height="1288"
            decoding="async"
            fetchPriority="high"
            srcSet="/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w"
            sizes="100vw"
          />
          <div className="hero-page-copy">
            <p className="eyebrow">INSPIRATIONS · FÊTES ET CULTURES DE L’INDE</p>
            <h1>Kolkata, l’énergie de Durga Puja</h1>
            <p>
              Les créations éphémères, les quartiers et la vie collective donnent à Kolkata une
              atmosphère particulière pendant Durga Puja.
            </p>
          </div>
          <figcaption className="page-hero-caption">ILLUSTRATION · AU FIL DU GANGE</figcaption>
        </section>


        <section className="festival-guide-intro">
          <div className="fgi-container">
            <p className="eyebrow">COMPRENDRE AVANT DE PARTIR</p>
            <h2 className="fgi-heading">Durga Puja : les repères essentiels</h2>
            <p className="fgi-subtext">
              Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la
              vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir
              le bon lieu et le bon moment pour votre visite.
            </p>

            <div className="fgi-facts">
              <div className="fact-item">
                <span>Période habituelle</span>
                <strong>Septembre–octobre</strong>
              </div>
              <div className="fact-item">
                <span>Régions à découvrir</span>
                <strong>Kolkata et Bengale occidental</strong>
              </div>
              <div className="fact-item">
                <span>Avant de réserver</span>
                <strong>
                  Vérifier la date, les accès et le programme de votre année avec l&apos;organisateur.
                </strong>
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
          </div>
          <style>{`
            .festival-guide-intro {
              background-color: #fff;
              padding: 80px 5vw 0;
            }
            .fgi-container {
              max-width: 1200px;
              margin: 0 auto;
            }
            .fgi-container .eyebrow {
              color: #c6a86d;
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 1.5px;
              text-transform: uppercase;
              margin-bottom: 24px;
            }
            .fgi-heading {
              font-family: "Playfair Display", serif;
              font-size: 52px;
              font-weight: 400;
              color: #242727;
              margin: 0 0 24px 0;
              line-height: 1.1;
            }
            .fgi-subtext {
              font-size: 18px;
              line-height: 1.6;
              color: #555d55;
              max-width: 800px;
              margin: 0 0 60px 0;
            }
            .fgi-facts {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 40px;
              margin-bottom: 80px;
            }
            .fact-item {
              display: flex;
              flex-direction: column;
              gap: 8px;
            }
            .fact-item span {
              font-size: 14px;
              color: #8c734b;
            }
            .fact-item strong {
              font-size: 16px;
              font-weight: 500;
              color: #555d55;
              line-height: 1.5;
            }
            .fgi-nav {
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
              .fgi-heading {
                font-size: 40px;
              }
              .fgi-facts {
                grid-template-columns: 1fr;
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
            <strong>Septembre–octobre</strong>
          </div>
          <div>
            <span>OÙ VOYAGER</span>
            <strong>Bengale</strong>
          </div>
          <div>
            <span>À PRÉVOIR</span>
            <strong>Dates à confirmer pour votre année</strong>
          </div>
        </div>
        

        <style>{`
          .journey-facts {
            display: flex;
            justify-content: space-between;
            background-color: #303637;
            padding: 40px 5vw;
            color: #fff;
          }
          .jf-item {
            display: flex;
            flex-direction: column;
            gap: 8px;
            flex: 1;
          }
          .jf-item span {
            color: #c6a86d;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 1.5px;
            text-transform: uppercase;
          }
          .jf-item strong {
            font-size: 15px;
            font-weight: 500;
          }
          @media (max-width: 900px) {
            .journey-facts {
              flex-direction: column;
              gap: 32px;
            }
            .jf-item {
              text-align: left !important;
            }
          }
        `}</style>


        <div className="cv-content-sections">
          <div className="hc-container">
            <article id="origines" className="hc-article">
              <p className="eyebrow">DURGA PUJA</p>
              <h2>Le nom, les origines et les récits.</h2>
              <p>Puja signifie un acte de culte ou d&apos;hommage. Durga Puja honore la déesse Durga et rappelle, dans le récit hindou, sa victoire sur Mahishasura, le démon-buffle. Au Bengale, la fête évoque aussi le retour de la déesse auprès de sa famille. Le combat symbolique et les retrouvailles donnent deux lectures complémentaires des représentations que l&apos;on découvre.</p>
              <p>Les célébrations familiales et aristocratiques ont progressivement laissé une large place aux pujas de quartier et aux créations collectives. À Kolkata, des ateliers, comités, artistes et habitants préparent pendant des mois un événement éphémère. La Durga Puja de Kolkata a été inscrite en 2021 sur la Liste représentative du patrimoine culturel immatériel de l&apos;humanité de l&apos;UNESCO.</p>
            </article>

            <hr className="hc-divider" />

            <article id="quand" className="hc-article">
              <p className="eyebrow">DURGA PUJA</p>
              <h2>Quand la fête a-t-elle lieu ?</h2>
              <p>Le calendrier lunaire place habituellement la fête en septembre ou octobre. Les journées de Shashthi, Saptami, Ashtami, Navami et Dashami forment le cœur des célébrations. Mahalaya marque un autre repère en amont. Pour voyager, choisissez vos jours selon votre intérêt : ateliers avant l&apos;ouverture, pandals pendant la fête ou processions finales. Les horaires locaux varient.</p>
            </article>

            <hr className="hc-divider" />

            <article id="traditions" className="hc-article">
              <p className="eyebrow">DURGA PUJA</p>
              <h2>Ce que l&apos;on peut voir et comprendre.</h2>
              <figure className="hc-figure">
                <img src="/artisan-reference-opt-946.webp" alt="À Kumartuli, un artisan prépare les représentations de Durga" />
                <figcaption>
                  À Kumartuli, un artisan prépare les représentations de Durga. <a href="#">Mike Prince</a> · <a href="#">CC BY 2.0</a> · WebP, sans recadrage.
                </figcaption>
              </figure>
              <p>Les pandals sont des pavillons temporaires, parfois conçus autour d&apos;un thème artistique ou social. Ils abritent des représentations de Durga et de ses enfants. On y entend le dhaak, tambour bengali, et l&apos;on peut observer des prières et des rassemblements. À Dashami, les processions et immersions marquent les adieux à la déesse. Les visites des ateliers de Kumartuli se préparent avant la fête, dans le respect du travail des artisans.</p>
            </article>

            <hr className="hc-divider" />

            <article id="importance" className="hc-article">
              <p className="eyebrow">DURGA PUJA</p>
              <h2>Pourquoi cette fête compte.</h2>
              <p>Durga Puja associe dévotion, création et vie de quartier. Le patrimoine se trouve autant dans les techniques et la coopération que dans les statues achevées. Pour le visiteur, comprendre qui a imaginé un pandal et comment il a été construit donne du sens à la promenade. Il n&apos;est pas nécessaire de partager les croyances pour apprécier ce travail collectif.</p>
            </article>

            <hr className="hc-divider" />

            <article id="saveurs" className="hc-article">
              <p className="eyebrow">DURGA PUJA</p>
              <h2>Les saveurs et les moments de partage.</h2>
              <p>Le bhog, repas offert puis partagé dans certaines pujas, peut comprendre du khichuri et des accompagnements ; la distribution dépend du lieu. Les douceurs bengalies permettent de prolonger la découverte dans une boutique. Demandez avant de participer à un repas communautaire et vérifiez les ingrédients : un moment de partage religieux n&apos;est pas un buffet accessible sans conditions.</p>
            </article>

            <hr className="hc-divider" />

            <article id="le-deroulement" className="hc-article">
              <p className="eyebrow">DURGA PUJA</p>
              <h2>La déesse, la famille et la ville</h2>
              
              <h3>Durga et Mahishasura</h3>
              <p>Le récit religieux présente Durga affrontant Mahishasura, le démon-buffle. Sa victoire incarne la puissance protectrice de la déesse et la victoire du bien sur le mal. Au Bengale, la fête évoque aussi son retour auprès de sa famille. Ces lectures se complètent : les représentations montrent une figure divine, mais la célébration porte également des sentiments familiers de retour et de séparation.</p>
              
              <h3>Des demeures aux quartiers</h3>
              <p>Des célébrations familiales coexistent avec de grandes pujas communautaires. Les comités de quartier, les artistes et les artisans préparent des installations appelées pandals. Il ne s&apos;agit pas seulement de temples temporaires : leur scénographie peut développer un thème artistique. Les styles varient beaucoup, et une visite de plusieurs quartiers révèle davantage qu&apos;une liste des installations les plus médiatisées.</p>
              
              <h3>Un patrimoine vivant</h3>
              <p>La Durga Puja à Kolkata est inscrite depuis 2021 sur la Liste représentative du patrimoine culturel immatériel de l&apos;humanité de l&apos;UNESCO. Cette reconnaissance concerne une pratique collective, ses savoir-faire et sa transmission. Elle ne transforme pas la fête en spectacle destiné aux touristes. Les habitants restent les premiers acteurs et les espaces de dévotion demandent une présence respectueuse.</p>
            </article>

            <hr className="hc-divider" />

            <article id="les-lieux" className="hc-article">
              <p className="eyebrow">DURGA PUJA</p>
              <h2>De l&apos;atelier à l&apos;immersion</h2>
              
              <h3>Kumartuli avant les célébrations</h3>
              <p>Le quartier des ateliers permet de voir la fabrication des images de la déesse, lorsque les artisans acceptent des visiteurs. Argile, armatures, peinture et ornements participent à un travail de longue préparation. À l&apos;approche de la fête, les délais sont serrés : demandez l&apos;autorisation, ne touchez pas les œuvres et laissez les passages libres. L&apos;atelier n&apos;est pas un décor installé pour la photographie.</p>
              
              <h3>Les principaux jours</h3>
              <p>Les jours de Shashthi, Saptami, Ashtami, Navami et Dashami structurent la phase principale, avec des rites qui diffèrent selon les communautés. On peut entendre les tambours dhak, voir les offrandes et assister à certains moments publics. Dashami marque les adieux et l&apos;immersion des images. Les processions et accès aux berges sont soumis à l&apos;organisation locale ; on ne s&apos;y rend pas sans vérifier les conditions.</p>
            </article>

            <hr className="hc-divider" />

            <article id="reperes-pratiques" className="hc-article">
              <p className="eyebrow">DURGA PUJA</p>
              <h2>Découvrir Kolkata pendant la fête</h2>
              
              <h3>Une visite par quartiers</h3>
              <p>Le soir révèle les éclairages et l&apos;énergie de la foule ; une visite plus tôt peut offrir de meilleures conditions pour observer la création artistique. Choisissez un ensemble cohérent de quartiers et un point de retour, plutôt qu&apos;un trajet traversant toute la ville. Les fermetures de circulation et les files d&apos;attente peuvent transformer les temps de déplacement. Une promenade guidée doit garder des pauses.</p>
              
              <h3>Le bhog et les questions pratiques</h3>
              <p>Le bhog est une nourriture offerte dans le contexte rituel, puis parfois partagée selon les usages de la puja. Il ne faut pas supposer qu&apos;un repas est servi à tout moment ni que chaque lieu accueille les visiteurs de la même manière. Portez une tenue confortable, demandez avant de photographier une cérémonie et évitez le flash près des personnes en prière. Pour les enfants, choisissez une visite courte et un lieu moins dense.</p>
            </article>

            <hr className="hc-divider" />

            <article id="votre-visite" className="hc-article">
              <p className="eyebrow">DURGA PUJA</p>
              <h2>Vivre la fête à votre rythme.</h2>
              <p>À Kolkata, sélectionnez quelques pandals proches plutôt qu&apos;un circuit qui traverse toute la ville. Une visite de jour permet de lire les détails ; une courte sortie le soir révèle les lumières, avec une affluence plus forte. Un guide aide à relier les images au récit et à lire les thèmes, mais ne garantit pas de contourner les files ou les fermetures temporaires.</p>
              <p>Prévoyez des pauses, un point de rendez-vous et des déplacements souples. Les rues peuvent être réglementées pendant les rassemblements. Demandez avant de photographier des fidèles ou les ateliers, et ne bloquez pas les passages pour cadrer une image. Les immersions demandent une observation à distance dans les zones autorisées ; elles ne constituent pas une activité où le visiteur intervient librement.</p>
            </article>

            <hr className="hc-divider" />

            <article id="sources-officielles" className="hc-article">
              <p className="eyebrow">POUR ALLER PLUS LOIN</p>
              <h2>Sources officielles et informations utiles.</h2>
              <p>Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l&apos;année suivante. Les liens s&apos;ouvrent dans un nouvel onglet.</p>
              <ul className="hc-sources-list">
                <li><a href="#" target="_blank" rel="noopener noreferrer">Incredible India · traditions de Durga Puja</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer">UNESCO · la Durga Puja à Kolkata, en français</a></li>
              </ul>
            </article>
            <hr className="hc-divider" />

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
              font-size: 16px;
              color: #242727;
              margin: 32px 0 16px 0;
              font-weight: 500;
            }
            .hc-article p {
              font-size: 16px;
              line-height: 1.8;
              color: #555d55;
              margin-bottom: 24px;
            }
            .hc-sources-list {
              list-style: none;
              padding: 0;
              margin: 40px 0 0 0;
            }
            .hc-sources-list li {
              border-bottom: 1px solid #e3e3da;
            }
            .hc-sources-list li a {
              display: block;
              padding: 24px 0;
              font-size: 16px;
              color: #8c734b;
              text-decoration: none;
            }
            .hc-sources-list li a:hover {
              color: #242727;
            }
            .hc-divider {
              border: none;
              border-top: 1px solid #e3e3da;
              margin: 60px 0;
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
              margin-top: 16px;
              font-size: 13px;
              color: #888;
              line-height: 1.5;
            }
            .hc-figure figcaption a {
              text-decoration: underline;
              color: inherit;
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
            @media (max-width: 1100px) {
              .vs-heading {
                white-space: normal;
                margin-left: 0;
              }
            }
            @media (max-width: 900px) {
              .vs-container {
                flex-direction: column;
                gap: 32px;
              }
            }
          `}</style>
        </section>

        <section className={"section"}><a className={"text-link"} href={"/inspirations#octobre"}>{"Retrouver les inspirations de la saison"}</a></section>
        
        <section className={"festival-context"}>
          <div>
            <p className={"eyebrow"}>{"LE REGARD INDEORA"}</p>
            <h2>{"Une ville qui se transforme."}</h2>
            <p>{"Les créations éphémères et les quartiers donnent à Kolkata un rythme particulier. Nous cherchons un équilibre entre découverte, marche et temps de pause."}</p>
          </div>
          <aside>
            <p className={"eyebrow"}>{"POUR BIEN LE VIVRE"}</p>
            <p>{"La circulation et la foule peuvent modifier les déplacements. Les visites se préparent avec souplesse, un accompagnement local et des hébergements bien situés."}</p>
            <a className={"text-link"} href={"/creer-mon-voyage?envie=durga-puja"}>{"Imaginer mon voyage autour de cette fête"}</a>
          </aside>
        </section>

        <section className="page-cta section">
          <p className="eyebrow">LA SUITE S’ÉCRIT AVEC VOUS</p>
          <h2>Et si nous en parlions ?</h2>
          <p>
            Un premier échange en français pour imaginer les étapes, les rencontres et le rythme
            qui vous ressemblent.
          </p>
          <a className="button gold" href="/creer-mon-voyage?envie=Kolkata,%20l%E2%80%99%C3%A9nergie%20de%20Durga%20Puja">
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
              <p>
                Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent
                des itinéraires fondés sur des expériences authentiques.
              </p>
            </article>
            <article>
              <span className="why-illustration why-illustration-2" aria-hidden="true"></span>
              <h3>Voyages sur mesure</h3>
              <p>
                Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de
                voyage et de votre rythme.
              </p>
            </article>
            <article>
              <span className="why-illustration why-illustration-3" aria-hidden="true"></span>
              <h3>Guides privés</h3>
              <p>
                Profitez de visites enrichissantes avec des guides expérimentés, anglophones et
                francophones.
              </p>
            </article>
            <article>
              <span className="why-illustration why-illustration-4" aria-hidden="true"></span>
              <h3>Assistance voyage 24h/24 et 7j/7</h3>
              <p>
                Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une
                expérience fluide et sans souci.
              </p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
