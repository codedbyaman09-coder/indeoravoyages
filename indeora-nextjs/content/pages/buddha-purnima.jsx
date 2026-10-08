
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
              Bodhgaya, au temps du Bouddha — voyage autour des festivals en Inde
            </span>
          </nav>

          <img
            src="/ladakh-opt-1600.webp"
            alt="Monastère bouddhiste de Thiksey au Ladakh, illustration de la tradition bouddhiste"
            width={2048}
            height={1149}
            decoding="async"
            fetchPriority="high"
            srcSet="/ladakh-opt-480.webp 479w, /ladakh-opt-960.webp 960w, /ladakh-opt-1600.webp 1600w"
            sizes="100vw"
          />

          <div className="hero-page-copy">
            <p className="eyebrow">
              INSPIRATIONS · FÊTES ET CULTURES DE L’INDE
            </p>

            <h1>Bodhgaya, au temps du Bouddha</h1>

            <p>
              Buddha Purnima rassemble les pratiquants autour de lieux
              essentiels de la tradition bouddhique. Le voyage invite à
              comprendre et à observer.
            </p>
          </div>

          <figcaption className="page-hero-caption">
            ILLUSTRATION · PATRIMOINE BOUDDHISTE
          </figcaption>
        </section>

        <section className="festival-guide-intro">
          <div className="fgi-container">
            <p className="eyebrow">COMPRENDRE AVANT DE PARTIR</p>
            <h2>Buddha Purnima : les repères essentiels</h2>
            <p className="fgi-description">
              Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.
            </p>

            <div className="fgi-facts">
              <div className="fgi-fact">
                <span>Période habituelle</span>
                <strong>Avril–mai, selon la pleine lune</strong>
              </div>
              <div className="fgi-fact">
                <span>Régions à découvrir</span>
                <strong>Bodhgaya, Sarnath et lieux bouddhiques</strong>
              </div>
              <div className="fgi-fact">
                <span>Avant de réserver</span>
                <strong>Vérifier la date, les accès et le programme de votre année avec l&apos;organisateur.</strong>
              </div>
            </div>

            <nav className="fgi-index" aria-label="Sommaire de cette page">
              <span>Dans cette page</span>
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
              gap: 8px;
            }
            .fgi-fact span {
              font-size: 13px;
              color: #767676;
            }
            .fgi-fact strong {
              font-size: 14px;
              font-weight: 500;
              color: #242727;
            }
            .fgi-index {
              display: flex;
              flex-wrap: wrap;
              align-items: center;
              gap: 16px 24px;
              padding-top: 32px;
              border-top: 1px solid #e3e3da;
            }
            .fgi-index span {
              font-size: 11px;
              font-weight: 600;
              letter-spacing: 1.5px;
              color: #767676;
              text-transform: uppercase;
              margin-right: 8px;
            }
            .fgi-index a {
              font-size: 14px;
              color: #555d55;
              text-decoration: none;
              border-bottom: 1px solid transparent;
              padding-bottom: 2px;
            }
            .fgi-index a:hover {
              color: #242727;
              border-bottom-color: #242727;
            }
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
              .jf-container {
                flex-direction: column;
                align-items: flex-start;
                gap: 24px;
              }
            }
          `}</style>
        </section>

        <div className="journey-facts">
          <div>
            <span>PÉRIODE HABITUELLE</span>
            <strong>Avril–mai</strong>
          </div>
          <div>
            <span>OÙ VOYAGER</span>
            <strong>Bihar & Sarnath</strong>
          </div>
          <div>
            <span>À PRÉVOIR</span>
            <strong>Dates à confirmer pour votre année</strong>
          </div>
        </div>
        

        <section className="cv-content-sections">
          <div className="hc-container">
            <article id="origines" className="hc-article">
              <p className="eyebrow">BUDDHA PURNIMA</p>
              <h2>Le nom, les origines et les récits.</h2>
              <p>Purnima signifie « pleine lune ». Buddha Purnima est liée à la pleine lune de Vaisakha ; le nom Vesak est également employé dans de nombreux pays. Selon les traditions bouddhiques, cette période commémore la naissance de Siddhartha Gautama, son éveil et son entrée dans le parinirvana. Les calendriers et la manière de commémorer ces événements peuvent différer entre communautés.</p>
              <p>Le parcours du Bouddha relie des lieux distincts : Lumbini, aujourd&apos;hui au Népal, pour sa naissance ; Bodhgaya pour l&apos;éveil ; Sarnath pour le premier enseignement ; Kushinagar pour le parinirvana. La fête ne les rassemble pas géographiquement. Elle invite à lire cette trajectoire spirituelle, de la recherche de Siddhartha à la transmission de ses enseignements, plutôt qu&apos;à chercher un spectacle unique.</p>
            </article>

            <hr className="hc-divider" />

            <article id="quand" className="hc-article">
              <p className="eyebrow">BUDDHA PURNIMA</p>
              <h2>Quand la fête a-t-elle lieu ?</h2>
              <p>La fête tombe généralement en avril ou mai, à une date lunaire qui change chaque année. Les monastères de différentes traditions peuvent suivre des calendriers propres. Confirmez la cérémonie et son lieu avant de prévoir un séjour centré sur elle. Une visite de Bodhgaya pendant cette période demande aussi d&apos;anticiper la chaleur et l&apos;affluence.</p>
            </article>

            <hr className="hc-divider" />

            <article id="traditions" className="hc-article">
              <p className="eyebrow">BUDDHA PURNIMA</p>
              <h2>Ce que l&apos;on peut voir et comprendre.</h2>
              <figure className="hc-figure">
                <img src="/festival-buddha-purnima-960.webp" alt="Temple de la Mahabodhi à Bodh Gaya" />
                <figcaption>
                  Temple de la Mahabodhi à Bodh Gaya — vue du lieu, hors célébration de Buddha Purnima. <a href="#" target="_blank" rel="noopener noreferrer">Amitabha Gupta</a> · <a href="#" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · WebP, sans recadrage.
                </figcaption>
              </figure>
              <p>On peut observer des offrandes de fleurs et de lampes, entendre des récitations et assister, lorsque cela est autorisé, à des temps de méditation. Certains lieux pratiquent le bain symbolique d&apos;une statue du Bouddha. Les dons et les actions de générosité ont également leur place. Il s&apos;agit de pratiques religieuses : on peut regarder sans participer et sans interrompre les personnes recueillies.</p>
            </article>

            <hr className="hc-divider" />

            <article id="importance" className="hc-article">
              <p className="eyebrow">BUDDHA PURNIMA</p>
              <h2>Pourquoi cette fête compte.</h2>
              <p>La compassion, la conduite éthique et l&apos;attention aux autres donnent sens à la journée. La valeur du voyage est dans la compréhension des gestes : une fleur peut rappeler l&apos;impermanence, une lampe évoquer la clarté. Les explications doivent respecter la diversité du bouddhisme. Une rencontre avec un enseignant, si elle est acceptée et préparée, apporte davantage qu&apos;un commentaire général sur la « spiritualité ».</p>
            </article>

            <hr className="hc-divider" />

            <article id="saveurs" className="hc-article">
              <p className="eyebrow">BUDDHA PURNIMA</p>
              <h2>Les saveurs et les moments de partage.</h2>
              <p>Il n&apos;existe pas de menu unique de Buddha Purnima dans toute l&apos;Inde. Les offrandes et repas changent selon les lieux et les communautés. Demandez ce qui est destiné à être partagé et ce qui relève d&apos;un rituel. Pour un repas à l&apos;extérieur, une table calme et des préparations simples permettent de conserver le rythme contemplatif de la journée.</p>
            </article>

            <hr className="hc-divider" />

            <article id="le-deroulement" className="hc-article">
              <p className="eyebrow">BUDDHA PURNIMA</p>
              <h2>Comprendre Vesak et les lieux du Bouddha</h2>
              
              <p className="hc-subtitle">Trois moments de la vie du Bouddha</p>
              <p>De nombreuses traditions bouddhiques associent Vesak à la naissance du Bouddha, à son éveil et à sa disparition, appelée parinirvana. Buddha Purnima est le nom courant de cette célébration en Inde. Les communautés n&apos;utilisent pas toutes le même calendrier ni les mêmes formes rituelles ; le visiteur doit se renseigner sur le lieu précis plutôt que supposer une pratique uniforme.</p>

              <p className="hc-subtitle">Ne pas confondre les sites</p>
              <p>Lumbini, aujourd&apos;hui au Népal, est associé à la naissance. Bodhgaya, au Bihar, est le lieu de l&apos;éveil. Sarnath, près de Varanasi, est lié au premier enseignement ; Kushinagar, en Uttar Pradesh, au parinirvana. Ces repères expliquent pourquoi plusieurs lieux accueillent des célébrations. Ils sont éloignés : un voyage qui les réunit nécessite du temps et une organisation adaptée.</p>

              <p className="hc-subtitle">Une journée de recueillement</p>
              <p>Offrandes, chants, enseignements et temps de méditation peuvent rythmer la journée. Certaines personnes privilégient également les actes de générosité. Ce qui est accessible dépend du monastère et de la communauté. Pour le visiteur, rester un moment sans photographier peut être aussi instructif qu&apos;une explication : la fête se comprend dans la concentration des participants.</p>
            </article>

            <hr className="hc-divider" />

            <article id="les-lieux" className="hc-article">
              <p className="eyebrow">BUDDHA PURNIMA</p>
              <h2>Bodhgaya et Sarnath : deux façons d&apos;approcher la fête</h2>

              <p className="hc-subtitle">À Bodhgaya</p>
              <p>Le complexe de la Mahabodhi est au centre du pèlerinage. Les monastères de différentes traditions présents dans la ville permettent de percevoir la diversité du monde bouddhique. Il faut distinguer une visite architecturale, une cérémonie ouverte au public et une pratique guidée : l&apos;accès à l&apos;une ne donne pas automatiquement accès aux autres. Vérifiez les règles concernant les appareils et les photographies.</p>

              <p className="hc-subtitle">À Sarnath</p>
              <p>Le lieu invite à comprendre la transmission de l&apos;enseignement après l&apos;éveil. La découverte peut associer les vestiges, les monuments et, selon les horaires, le musée. Les cérémonies possèdent leur propre déroulement, indépendant des ouvertures des sites. Depuis Varanasi, prévoyez une excursion laissant un vrai temps sur place ; la distance seule ne suffit pas à estimer les trajets dans la circulation.</p>
            </article>

            <hr className="hc-divider" />

            <article id="reperes-pratiques" className="hc-article">
              <p className="eyebrow">BUDDHA PURNIMA</p>
              <h2>Se préparer à une visite paisible</h2>
              
              <p className="hc-subtitle">Purnima, Dharma, sangha</p>
              <p>Purnima signifie pleine lune. Dharma peut désigner ici l&apos;enseignement du Bouddha ; sangha, la communauté des pratiquants, avec un sens plus précis selon les traditions. Ces mots aident à lire les explications sur place. Ils ne remplacent pas une présentation des différences entre écoles : un guide attentif évitera d&apos;attribuer un seul rite à tous les bouddhistes.</p>

              <p className="hc-subtitle">Faut-il pratiquer pour venir ?</p>
              <p>Il est possible d&apos;observer les espaces ouverts aux visiteurs sans être bouddhiste. Demandez avant de rejoindre un groupe assis ou de recevoir un enseignement, et évitez de traverser une assemblée en prière. La saison peut être très chaude : gardez des pauses et de l&apos;eau à disposition. Une expérience de méditation se choisit selon votre niveau et la langue de l&apos;encadrement, pas seulement selon le décor.</p>
            </article>

            <hr className="hc-divider" />

            <article id="votre-visite" className="hc-article">
              <p className="eyebrow">BUDDHA PURNIMA</p>
              <h2>Vivre la fête à votre rythme.</h2>
              <p>Choisissez Bodhgaya pour comprendre le lieu de l&apos;éveil ou Sarnath pour découvrir les premiers enseignements près de Varanasi. Un parcours entre plusieurs sites bouddhiques demande plusieurs jours et des déplacements organisés. Gardez une visite accompagnée courte, puis du temps pour observer ; une séance de méditation se réserve seulement auprès d&apos;un lieu qui accueille réellement les visiteurs.</p>
              <p>Portez une tenue respectueuse, parlez doucement et vérifiez les règles sur les appareils photo et les téléphones. Une cérémonie n&apos;est pas un décor où se déplacer librement. Au printemps, privilégiez les heures moins chaudes et ménagez des pauses. La présence d&apos;une fête ne garantit ni une audience avec un religieux ni l&apos;accès à tous les espaces d&apos;un monastère.</p>
            </article>

            <hr className="hc-divider" />

            <article id="sources-officielles" className="hc-article">
              <p className="eyebrow">POUR ALLER PLUS LOIN</p>
              <h2>Sources officielles et informations utiles.</h2>
              <p>Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l&apos;année suivante. Les liens s&apos;ouvrent dans un nouvel onglet.</p>
              
              <ul className="hc-links">
                <li><a href="#" target="_blank" rel="noopener noreferrer">Incredible India · Buddha Purnima</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer">Incredible India · repères de la fête</a></li>
              </ul>
            </article>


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

                          <hr className="hc-divider" />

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
            .split-article .hc-divider {
              grid-column: 1 / -1;
              width: 100%;
              margin-top: 20px;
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

            <h2>Observer, comprendre, respecter.</h2>

            <p>
              Les lieux de pèlerinage accueillent des pratiquants venus
              de plusieurs traditions. Une visite accompagnée permet
              d’apporter du contexte sans interrompre les temps religieux.
            </p>
          </div>

          <aside>
            <p className="eyebrow">POUR BIEN LE VIVRE</p>

            <p>
              Nous vérifions les horaires et les conditions d’accès, et
              conservons des temps libres. Les distances entre Bodhgaya
              et les autres étapes demandent une préparation attentive.
            </p>

            <a
              className="text-link"
              href="/creer-mon-voyage?envie=buddha-purnima"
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
            href="/creer-mon-voyage?envie=Bodhgaya,%20au%20temps%20du%20Bouddha"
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
