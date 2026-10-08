export default function Page() {
    return <>
        <a className={"skip-link"} href={"#main-content"}>{"Aller au contenu"}</a>
        <main id={"main-content"}><section className={"page-hero"}><nav className={"hero-breadcrumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>{"Accueil"}</a><span>{"/"}</span><span>{"Le yoga au bord du Gange — voyage autour des festivals en Inde"}</span></nav><img src={"/rishikesh-source-opt-1200.webp"} alt={"Pratique du yoga face au Gange et au pont de Rishikesh"} decoding={"async"} fetchPriority={"high"} width={"1200"} height={"600"} srcSet={"/rishikesh-source-opt-480.webp 480w, /rishikesh-source-opt-960.webp 960w, /rishikesh-source-opt-1200.webp 1200w"} sizes={"100vw"} /><div className={"hero-page-copy"}><p className={"eyebrow"}>{"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE"}</p><h1>{"Le yoga au bord du Gange"}</h1><p>{"Un temps pour découvrir la pratique du yoga dans son contexte indien, au-delà d’une simple séance."}</p></div><figcaption className={"page-hero-caption"}>{"RISHIKESH · AU FIL DU GANGE"}</figcaption></section>        <section className="festival-guide-intro">
            <div className="fgi-container">
                <p className="eyebrow">COMPRENDRE AVANT DE PARTIR</p>
                <h2>La Journée internationale du yoga : les repères essentiels</h2>
                <p className="fgi-description">
                    Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.
                </p>

                <div className="fgi-facts">
                    <div className="fgi-fact">
                        <span>Période habituelle</span>
                        <strong>21 juin, chaque année</strong>
                    </div>
                    <div className="fgi-fact">
                        <span>Régions à découvrir</span>
                        <strong>Rishikesh et de nombreuses villes de l&apos;Inde</strong>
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
              font-size: 36px;
              font-weight: 400;
              color: #242727;
              margin: 0 0 24px 0;
              white-space: nowrap;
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
                font-size: 28px;
                white-space: normal;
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
            <strong>Juin</strong>
          </div>
          <div>
            <span>OÙ VOYAGER</span>
            <strong>Rishikesh</strong>
          </div>
          <div>
            <span>À PRÉVOIR</span>
            <strong>Dates à confirmer pour votre année</strong>
          </div>
        </div>
           
            <section className="cv-content-sections">
                <div className="hc-container">
                    <article id="origines" className="hc-article">
                        <p className="eyebrow">LA JOURNÉE INTERNATIONALE DU YOGA</p>
                        <h2>Le nom, les origines et les récits.</h2>
                        <p>Le mot yoga vient du sanskrit et évoque l&apos;union. Il désigne des traditions indiennes de pratique et de réflexion qui ne se limitent pas aux postures. La Journée internationale du yoga est un rendez-vous contemporain de sensibilisation : elle permet de découvrir cet héritage, mais elle n&apos;est pas une fête religieuse ancienne fondée sur une légende.</p>
                        <p>L&apos;Assemblée générale des Nations Unies a proclamé cette journée le 11 décembre 2014, à la suite d&apos;une proposition de l&apos;Inde. La première édition a eu lieu en 2015. Le 21 juin, proche du solstice d&apos;été dans l&apos;hémisphère nord, a été retenu pour ce rendez-vous annuel. Il faut donc distinguer l&apos;histoire très ancienne du yoga de celle, récente, de la journée internationale.</p>
                    </article>

                    <hr className="hc-divider" />

                    <article id="quand" className="hc-article">
                        <p className="eyebrow">LA JOURNÉE INTERNATIONALE DU YOGA</p>
                        <h2>Quand la fête a-t-elle lieu ?</h2>
                        <p>La date est fixe : le 21 juin. Les villes, écoles, institutions et organisateurs annoncent leurs propres séances et rencontres. Une activité proposée à Rishikesh un autre jour peut être une pratique régulière d&apos;ashram, sans lien avec le programme officiel. Vérifiez le niveau, les modalités d&apos;inscription et l&apos;accueil des visiteurs avant de réserver.</p>
                    </article>

                    <hr className="hc-divider" />

                    <article id="traditions" className="hc-article">
                        <p className="eyebrow">LA JOURNÉE INTERNATIONALE DU YOGA</p>
                        <h2>Ce que l&apos;on peut voir et comprendre.</h2>

                        <figure className="hc-figure">
                            <img src="/rishikesh-source-opt-1200.webp" alt="Pratique du yoga face au Gange à Rishikesh" width="900" height="450" style={{ width: '100%', height: 'auto' }} />
                            <figcaption>Une pratique du yoga face au Gange à Rishikesh. Vue du lieu, hors événement officiel.</figcaption>
                        </figure>

                        <p>Le programme peut comprendre des séances collectives, une introduction aux postures, à la respiration ou à la méditation, ainsi que des échanges. Une grande séance publique donne à voir le rassemblement ; un petit cours laisse davantage de place aux questions. Les approches diffèrent entre écoles : demandez ce qui sera enseigné, par qui et dans quelle langue.</p>
                    </article>

                    <hr className="hc-divider" />

                    <article id="saveurs" className="hc-article">
                        <p className="eyebrow">LA JOURNÉE INTERNATIONALE DU YOGA</p>
                        <h2>Les saveurs et les moments de partage.</h2>
                        <p>Aucun repas rituel unique n&apos;est associé à cette journée. Certains centres proposent une cuisine végétarienne dans le cadre de leurs habitudes, mais cela dépend du lieu. Avant une séance, demandez au professeur quand manger et quelles préparations conviennent à l&apos;activité prévue. Une pause légère et du temps libre évitent d&apos;ajouter trop de visites à la pratique.</p>
                    </article>

                    <hr className="hc-divider" />

                    <article id="importance" className="hc-article">
                        <p className="eyebrow">LA JOURNÉE INTERNATIONALE DU YOGA</p>
                        <h2>Une journée récente, une tradition beaucoup plus ancienne</h2>

                        <p className="hc-subtitle">Le 21 juin et les Nations Unies</p>
                        <p>La Journée internationale du yoga a été proclamée par les Nations Unies en décembre 2014 et célébrée pour la première fois le 21 juin 2015. Cette date internationale est récente ; elle n&apos;est pas la date de naissance du yoga. Les rassemblements rendent la pratique visible, mais les traditions et les enseignements auxquels ils se réfèrent ont une histoire bien plus longue.</p>

                        <p className="hc-subtitle">Au-delà des postures</p>
                        <p>Le mot yoga est lié à une racine sanskrite souvent expliquée par les idées de joindre ou d&apos;unir. Ses usages et ses écoles sont nombreux. Les asanas, ou postures, constituent une partie de certaines pratiques ; la respiration, l&apos;attention et les règles de vie peuvent aussi compter. Réduire le yoga à la souplesse empêche de comprendre pourquoi il occupe une place dans la pensée et la vie indiennes.</p>

                        <p className="hc-subtitle">Du rassemblement à la pratique personnelle</p>
                        <p>Une séance collective du 21 juin permet de découvrir une ambiance et un programme public. Un cours en petit groupe donne davantage de place aux corrections et aux questions. Une retraite ou un séjour dans un ashram implique d&apos;autres rythmes et des règles propres. Ces expériences répondent à des attentes différentes ; choisissez celle qui convient à votre disponibilité et à votre niveau.</p>
                    </article>
                    <hr className="hc-divider" />

                    <article id="les-lieux" className="hc-article">
                        <p className="eyebrow">LA JOURNÉE INTERNATIONALE DU YOGA</p>
                        <h2>Rishikesh : comprendre le lieu, choisir son école</h2>

                        <p className="hc-subtitle">Le Gange et les ashrams</p>
                        <p>Rishikesh associe pèlerinage, enseignements et vie quotidienne au bord du Gange. La proximité du fleuve ne suffit pas à garantir la qualité d&apos;un cours. Demandez qui enseigne, dans quelle langue, à quel niveau et avec quel nombre de participants. Un ashram est un lieu organisé autour d&apos;une pratique et de règles ; ce n&apos;est pas toujours un hôtel avec quelques séances optionnelles.</p>

                        <p className="hc-subtitle">Une journée équilibrée</p>
                        <p>Une séance matinale, un repas, du repos puis une découverte de la ville constituent une proposition plus réaliste que plusieurs cours intensifs entre des visites. En juin, la chaleur et les conditions météorologiques demandent de la souplesse. Prévoyez une salle adaptée et ne choisissez pas systématiquement une séance extérieure uniquement pour la photographie. Les horaires précis dépendent des organisateurs.</p>
                    </article>

                    <hr className="hc-divider" />

                    <article id="reperes-pratiques" className="hc-article">
                        <p className="eyebrow">LA JOURNÉE INTERNATIONALE DU YOGA</p>
                        <h2>Questions à poser avant de réserver</h2>

                        <p className="hc-subtitle">Asana, pranayama, méditation</p>
                        <p>Asana désigne une posture ; pranayama, un travail sur le souffle dans les traditions concernées. Une pratique respiratoire peut être douce ou exigeante : elle ne se choisit pas à partir de son nom seul. Demandez le contenu du cours, la durée et les adaptations possibles. Les séances publiques de la journée internationale ne correspondent pas toutes à un enseignement individuel.</p>

                        <p className="hc-subtitle">Est-ce adapté aux débutants ?</p>
                        <p>Oui, si le cours est annoncé pour eux et propose des adaptations. Signalez les difficultés physiques et les limites pertinentes à l&apos;enseignant ; ne cherchez pas à imiter une posture inconfortable. Le voyage peut inclure une première découverte sans viser une formation professionnelle. Vérifiez aussi ce qui est inclus : matériel, repas, hébergement et éventuels déplacements ne sont pas automatiquement compris dans un cours.</p>
                    </article>

                    <hr className="hc-divider" />

                    <article id="votre-visite" className="hc-article">
                        <p className="eyebrow">LA JOURNÉE INTERNATIONALE DU YOGA</p>
                        <h2>Vivre la fête à votre rythme.</h2>
                        <p>À Rishikesh, choisissez une séance adaptée à votre expérience et un enseignant qui accepte d&apos;expliquer les exercices. Un débutant n&apos;a pas besoin d&apos;un programme intensif. Si vous souhaitez rester plusieurs jours, vérifiez le rythme, les conditions d&apos;hébergement et les possibilités de repos : un ashram, un hôtel et une retraite organisée ne proposent pas la même vie quotidienne.</p>
                        <p>En juin, chaleur et pluies possibles influencent les activités. Préférez un espace aéré ou abrité et gardez de l&apos;eau à disposition. Signalez au professeur toute limitation, sans forcer un mouvement pour suivre le groupe. La participation à un événement public ne donne pas accès à tous les espaces d&apos;un centre, et la photographie pendant un cours nécessite l&apos;accord des participants.</p>
                    </article>

                    <hr className="hc-divider" />

                    <article id="sources-officielles" className="hc-article">
                        <p className="eyebrow">POUR ALLER PLUS LOIN</p>
                        <h2>Sources officielles et informations utiles.</h2>
                        <p>Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l&apos;année suivante.</p>
                        <p>Les liens s&apos;ouvrent dans un nouvel onglet.</p>
                        <ul className="hc-links">
                            <li><a href="https://www.un.org/fr/observances/yoga-day" target="_blank" rel="noopener noreferrer">Nations Unies - Journée internationale du yoga</a></li>
                            <li><a href="https://news.un.org/fr/story/2015/06/318182-premiere-journee-internationale-du-yoga-lonu-en-appelle-ses-bienfaits" target="_blank" rel="noopener noreferrer">Nations Unies - origine du yoga et de la journée</a></li>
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
              grid-column: 1 / -1;
              width: 100%;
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
              margin: 0 0 0 -40px;
              font-size: 34px;
              white-space: nowrap;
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
                margin: 0 0 24px 0;
                white-space: normal;
                font-size: 24px;
              }
              .hc-article h2 {
                font-size: 34px;
              }
            }
          `}</style>
            </section>
            <section className={"section"}><a className={"text-link"} href={"/inspirations#avril"}>{"Retrouver les inspirations de la saison"}</a></section><section className={"festival-context"} id={"lecture-3"}><div><p className={"eyebrow"}>{"LE REGARD INDEORA"}</p><h2>{"Donner du temps à la pratique."}</h2><p>{"Une séance ponctuelle peut être une découverte ; plusieurs journées permettent d’explorer une approche avec un enseignant. Nous clarifions votre attente avant de choisir le séjour."}</p></div><aside><p className={"eyebrow"}>{"POUR BIEN LE VIVRE"}</p><p>{"Les événements publics et les programmes privés sont distincts. Niveau, langue des cours, durée et encadrement sont précisés ; les questions de santé relèvent de professionnels qualifiés."}</p><a className={"text-link"} href={"/creer-mon-voyage?envie=yoga-day"}>{"Imaginer mon voyage autour de cette fête"}</a></aside></section>
            <section className={"page-cta section"}><p className={"eyebrow"}>{"LA SUITE S’ÉCRIT AVEC VOUS"}</p><h2>{"Et si nous en parlions ?"}</h2><p>{"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent."}</p><a className={"button gold"} href={"/creer-mon-voyage?envie=Le%20yoga%20au%20bord%20du%20Gange"}>{"Créons votre voyage"}</a></section><section className={"why-indeora section"} aria-label={"Pourquoi voyager avec Indeora"}><div className={"why-heading"}><div><p className={"eyebrow"}>{"L’ATTENTION INDEORA"}</p><h2>{"Pourquoi voyager "}<em>{"avec Indeora ?"}</em></h2></div><a className={"text-link"} href={"/a-propos"}>{"Rencontrer notre équipe →"}</a></div><div className={"why-grid"}><article><span className={"why-illustration why-illustration-1"} aria-hidden={"true"}></span><h3>{"Experts locaux"}</h3><p>{"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."}</p></article><article><span className={"why-illustration why-illustration-2"} aria-hidden={"true"}></span><h3>{"Voyages sur mesure"}</h3><p>{"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."}</p></article><article><span className={"why-illustration why-illustration-3"} aria-hidden={"true"}></span><h3>{"Guides privés"}</h3><p>{"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."}</p></article><article><span className={"why-illustration why-illustration-4"} aria-hidden={"true"}></span><h3>{"Assistance voyage 24h/24 et 7j/7"}</h3><p>{"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."}</p></article></div></section></main>
    </>;
}
