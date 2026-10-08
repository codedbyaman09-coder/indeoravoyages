import type { Metadata } from "next";

import PageBehaviour from "../../_components/PageBehaviour";

export const metadata: Metadata = {
  title: "Inde du Sud : histoire, temples, cuisine et vie locale | Indeora",
  description:
    "Découvrez le Tamil Nadu, le Kerala et le Karnataka : histoire, géographie, villes, temples, backwaters, gastronomie et rencontres locales.",
};

const behaviour = {
  "bodyClass": "general-page",
  "bodyId": "page-top",
  "scripts": [
    {
      "src": "/pages.js",
      "type": "",
      "code": ""
    },
    {
      "src": "/indeora-chat.js",
      "type": "",
      "code": ""
    },
    {
      "src": "/cookie-preferences.js",
      "type": "",
      "code": ""
    },
    {
      "src": "/page-transition.js",
      "type": "",
      "code": ""
    }
  ]
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href={"/style.css"} />
      <link rel="stylesheet" href={"/signature.css"} />
      <link rel="stylesheet" href={"/destination-guide.css"} />
      <link rel="stylesheet" href={"/indeora-chat.css"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/inde-du-sud.html#page\", \"url\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/inde-du-sud.html\", \"name\": \"Inde du Sud : histoire, temples, cuisine et vie locale | Indeora\", \"description\": \"Découvrez le Tamil Nadu, le Kerala et le Karnataka : histoire, géographie, villes, temples, backwaters, gastronomie et rencontres locales.\", \"inLanguage\": \"fr\", \"isPartOf\": {\"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/#website\"}, \"keywords\": \"voyage Inde du Sud, Tamil Nadu, Kerala, Karnataka, temples Inde du Sud\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Destinations\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/destinations.html\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Inde du Sud\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/inde-du-sud.html\"}]}]}" }} />
      <PageBehaviour {...behaviour} />
      <a className={"skip-link"} href={"#main-content"}>
        {"Aller au contenu"}
      </a>
      <header className={"refined-nav"}>
        <div className={"nav-start"}>
          <details className={"site-menu"}>
            <summary aria-label={"Ouvrir le menu"}>
              <span className={"menu-lines"} aria-hidden={"true"}>
              </span>
              <span className={"menu-label"}>
                {"Menu"}
              </span>
            </summary>
            <nav aria-label={"Menu complet"}>
              <p className={"eyebrow"}>
                {"EXPLORER L’INDE"}
              </p>
              <a href={"/destinations"}>
                {"Destinations"}
              </a>
              <a href={"/voyages"}>
                {"Nos voyages"}
              </a>
              <a href={"/inspirations"}>
                {"Inspirations & festivals"}
              </a>
              <a href={"/voyage-sur-mesure"}>
                {"Voyage sur mesure"}
              </a>
              <a href={"/yoga-ayurveda"}>
                {"Yoga & Ayurveda"}
              </a>
              <p className={"eyebrow"}>
                {"LA MAISON INDEORA"}
              </p>
              <a href={"/a-propos"}>
                {"Notre équipe"}
              </a>
              <a href={"/esprit-indeora"}>
                {"L’esprit Indeora"}
              </a>
              <a href={"/experiences"}>
                {"Expériences en Inde"}
              </a>
              <a href={"/conseils-pratiques"}>
                {"Guide pratique"}
              </a>
              <a href={"/faq"}>
                {"Questions fréquentes"}
              </a>
              <a href={"/creer-mon-voyage"}>
                {"Parlons de votre voyage"}
              </a>
            </nav>
          </details>
          <nav className={"desktop-nav"} aria-label={"Navigation principale"}>
            <a href={"/destinations"}>
              {"Destinations"}
            </a>
            <a href={"/voyages"}>
              {"Nos voyages"}
            </a>
            <a href={"/inspirations"}>
              {"Inspirations"}
            </a>
          </nav>
        </div>
        <a className={"brand"} href={"/"} aria-label={"Indeora Voyages, accueil"}>
          <img src={"/indeora-logo-lossless.webp"} alt={"Indeora Voyages · Voyage autrement"} width={"6276"} height={"2779"} decoding={"async"} />
        </a>
        <div className={"nav-end"}>
          <nav className={"desktop-nav nav-secondary"} aria-label={"Préparer et découvrir Indeora"}>
            <a href={"/conseils-pratiques"}>
              {"Guide pratique"}
            </a>
            <a href={"/a-propos"}>
              {"Notre équipe"}
            </a>
          </nav>
          <a className={"button gold"} href={"/creer-mon-voyage"}>
            <span className={"nav-cta-full"}>
              {"Parlons de votre voyage"}
            </span>
            <span className={"nav-cta-short"}>
              {"Parlons-en"}
            </span>
          </a>
        </div>
      </header>
      <main id={"main-content"}>
        <section className={"page-hero"}>
          <nav className={"hero-breadcrumbs"} aria-label={"Fil d’Ariane"}>
            <a href={"/"}>
              {"Accueil"}
            </a>
            <span>
              {"/"}
            </span>
            <a href={"/destinations"}>
              {"Destinations"}
            </a>
            <span>
              {"/"}
            </span>
            <span>
              {"Inde du Sud"}
            </span>
          </nav>
          <img src={"/kerala-opt-1600.webp"} alt={"L’Inde des eaux  et des temples. "} width={"4032"} height={"2688"} decoding={"async"} fetchPriority={"high"} srcSet={"/kerala-opt-480.webp 480w, /kerala-opt-960.webp 960w, /kerala-opt-1600.webp 1600w"} sizes={"100vw"} />
          <div>
            <p className={"eyebrow"}>
              {"DESTINATION · Tamil Nadu · Kerala · Karnataka"}
            </p>
            <h1>
              {"L’Inde des eaux"}
              <br />
              <em>
                {"et des temples."}
              </em>
            </h1>
            <p>
              {"Au Sud, les cultures et les paysages changent d’une étape à l’autre. Temples vivants, maisons de caractère, collines et backwaters invitent à varier les découvertes."}
            </p>
          </div>
        </section>
        <section className={"postage-strip"} aria-label={"Notre signature"}>
          <div className={"postage-copy"}>
            <p className={"eyebrow"}>
              {"VOYAGER AUTREMENT"}
            </p>
            <h2>
              {"L’Inde commence là où les itinéraires s’arrêtent."}
            </h2>
            <p>
              {"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."}
            </p>
          </div>
          <div className={"postage-seal original-indeora-stamp"} aria-hidden={"true"}>
          </div>
        </section>
        <nav className={"reading-index destination-guide-index"} aria-label={"Sommaire de la destination"}>
          <a href={"#comprendre"}>
            {"La région"}
          </a>
          <a href={"#geographie"}>
            {"Géographie"}
          </a>
          <a href={"#histoire"}>
            {"Histoire"}
          </a>
          <a href={"#lieux"}>
            {"Lieux à visiter"}
          </a>
          <a href={"#saveurs"}>
            {"Saveurs"}
          </a>
          <a href={"#vie-locale"}>
            {"Vie locale"}
          </a>
          <a href={"#preparer"}>
            {"Préparer le voyage"}
          </a>
          <a href={"#idees-voyage"}>
            {"Idées de voyage"}
          </a>
        </nav>
        <section className={"page-text section destination-guide"} id={"comprendre"}>
          <div className={"destination-chapter-heading"}>
            <h2 style={{ whiteSpace: "nowrap", marginLeft: "-20px" }}>
              {"Qu’est-ce que le Rajasthan ?"}
            </h2>
            <figure className={"destination-chapter-photo"}>
              <img src={"/guide-reference-opt-942.webp"} alt={"Une rencontre accompagnée au Rajasthan."} width={"942"} height={"698"} loading={"lazy"} decoding={"async"} srcSet={"/guide-reference-opt-480.webp 480w, /guide-reference-opt-942.webp 942w"} sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} />
              <figcaption>
                {"Une rencontre accompagnée au Rajasthan."}
              </figcaption>
            </figure>
          </div>
          <div>
            <p>
              {"Le Rajasthan se situe dans le nord-ouest de l’Inde. Son nom évoque le « pays des rois », mais ses palais ne racontent qu’une partie de son histoire : marchands, artisans, agriculteurs, musiciens et communautés rurales ont aussi façonné cette région. On vient pour ses forteresses et ses villes anciennes ; on y reste volontiers pour les ruelles, les marchés et les paysages entre deux étapes."}
            </p>
            <p>
              {"C’est une bonne porte d’entrée pour une première découverte culturelle de l’Inde. L’architecture se lit facilement, les villes ont chacune leur caractère et les expériences peuvent varier : un musée le matin, un atelier de textile l’après-midi, puis une promenade au calme. Un parcours équilibré laisse le temps de comprendre les lieux plutôt que d’enchaîner les monuments."}
            </p>
          </div>
        </section>
        <section className={"page-text section destination-guide"} id={"geographie"}>
          <h2>
            {"Un grand État, entre désert et montagnes."}
          </h2>
          <div>
            <p>
              {"Avec environ 342 000 km², le Rajasthan est le plus grand État indien par sa superficie. Jaipur est sa capitale. Il partage ses frontières avec cinq États : le Punjab au nord, l’Haryana et l’Uttar Pradesh au nord-est, le Madhya Pradesh à l’est et au sud-est, et le Gujarat au sud-ouest. À l’ouest et au nord-ouest, il possède une frontière internationale avec le Pakistan."}
            </p>
            <p>
              {"Le Thar occupe une grande partie de l’ouest : dunes, terrains pierreux, villages et cultures adaptées à un milieu sec. La chaîne des Aravalli traverse l’État et donne au sud des reliefs, des vallées et des paysages plus verts. Le Rajasthan n’est donc pas un désert uniforme. Les lacs d’Udaipur, les collines de Ranakpur et les forêts de Ranthambore proposent des ambiances très différentes."}
            </p>
            <p>
              {"Delhi et Agra ne sont pas au Rajasthan. Delhi est un territoire de la capitale nationale ; Agra appartient à l’Uttar Pradesh. On les associe souvent au Rajasthan pour relier l’histoire moghole, le Taj Mahal et les anciennes cours rajputes. Cette combinaison constitue un voyage dans le Nord, et non une visite d’un seul État."}
            </p>
          </div>
        </section>
        <section className={"page-text section destination-guide"} id={"histoire"}>
          <div className={"destination-chapter-heading"}>
            <h2>
              {"Quelques repères pour lire son histoire."}
            </h2>
            <figure className={"destination-chapter-photo"}>
              <img src={"/destination-hampi-1200.webp"} alt={"Le patrimoine de Vijayanagara à Hampi, au Karnataka."} width={"1200"} height={"799"} loading={"lazy"} decoding={"async"} srcSet={"/destination-hampi-480.webp 480w, /destination-hampi-960.webp 960w, /destination-hampi-1200.webp 1200w"} sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} />
              <figcaption>
                {"Le Taj Mahal à Agra, pour relier le Rajasthan à l’histoire du Nord."}
                <a href={"https://commons.wikimedia.org/wiki/File:Hampi_chariot.jpg"} target={"_blank"} rel={"noopener noreferrer"}>
                  {"Photo : Apadegal · CC BY-SA 3.0 · recadrage à l’affichage"}
                </a>
              </figcaption>
            </figure>
          </div>
          <div>
            <p>
              {"Bien avant les palais actuels, la région accueillait des communautés agricoles et des échanges commerciaux. Kalibangan, dans le nord du Rajasthan, témoigne de la civilisation de l’Indus. Les routes caravanières ont ensuite relié le désert aux grands marchés du sous-continent, créant des richesses dont les demeures marchandes gardent la trace."}
            </p>
            <p>
              {"Au Moyen Âge, plusieurs dynasties rajputes développent leurs royaumes. Le Mewar, autour de Chittorgarh puis d’Udaipur, et le Marwar, autour de Jodhpur, possèdent des histoires distinctes. Les forteresses protègent des territoires, mais abritent aussi des palais, des temples et une vie de cour. Les relations avec les souverains moghols mêlent selon les périodes alliances, mariages politiques et conflits."}
            </p>
            <p>
              {"À partir du XIXe siècle, les États princiers conservent leurs souverains sous la prépondérance britannique. Après l’indépendance de l’Inde en 1947, leur intégration construit progressivement le Rajasthan moderne. Le 30 mars 1949 est une date majeure de cette union ; les ajustements territoriaux se poursuivent ensuite. Les palais devenus musées ou hôtels permettent aujourd’hui d’approcher ce passé, sans oublier la société contemporaine qui les entoure."}
            </p>
          </div>
        </section>
        <section className={"page-text section destination-guide destination-city-chapter"} id={"lieux"}>
          <div className={"destination-chapter-heading"}>
            <h2>
              {"Les villes et les lieux à découvrir."}
            </h2>
            <figure className={"destination-chapter-photo"}>
              <img src={"/jaipur-opt-1600.webp"} alt={"Le Hawa Mahal, au cœur de Jaipur."} width={"1600"} height={"1200"} loading={"lazy"} decoding={"async"} srcSet={"/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"} sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} />
              <figcaption>
                {"Le Hawa Mahal, au cœur de Jaipur."}
              </figcaption>
            </figure>
          </div>
          <div>
            <article>
              <h3>
                {"Jaipur : urbanisme, palais et savoir-faire."}
              </h3>
              <p>
                {"Fondée en 1727 par Sawai Jai Singh II, Jaipur est une capitale planifiée. Le City Palace raconte la vie de cour ; le Jantar Mantar montre l’importance de l’astronomie ; le Hawa Mahal permet de comprendre une architecture pensée pour regarder la rue. À proximité, Amber relie fortifications et décors de palais. Les bazars et les ateliers de bijoux ou d’impression textile complètent les visites."}
              </p>
            </article>
            <article>
              <h3>
                {"Jodhpur : le Marwar autour de Mehrangarh."}
              </h3>
              <p>
                {"Le fort Mehrangarh domine la vieille ville et présente armes, peintures et objets de cour. En contrebas, ruelles et maisons bleues conduisent aux marchés autour de la tour de l’horloge. Jaswant Thada offre une autre lecture de l’architecture funéraire royale. Dans les environs, une visite préparée avec des habitants permet de découvrir poterie, tissage et modes de vie ruraux."}
              </p>
            </article>
            <article>
              <h3>
                {"Udaipur : les lacs et l’histoire du Mewar."}
              </h3>
              <p>
                {"Le City Palace surplombe le lac Pichola. Le temple Jagdish, les petites rues et les ateliers de peinture miniature invitent à marcher entre deux visites. Une sortie sur le lac dépend des conditions du jour. Udaipur convient aux voyageurs qui souhaitent mêler patrimoine, promenades et temps libre, avec au moins deux nuits pour éviter une découverte trop rapide."}
              </p>
            </article>
            <article>
              <h3>
                {"Bikaner : une ville du désert qui se vit à pied."}
              </h3>
              <p>
                {"Le fort Junagarh se distingue par ses cours et ses décors, tandis que la vieille ville conserve havelis, temples jaïns et commerces. Bikaner est aussi connue pour ses spécialités salées et sa peinture miniature. Les environs ouvrent sur les villages et les paysages du Thar. C’est notre région d’ancrage : nous aimons y montrer le quotidien autant que les monuments."}
              </p>
            </article>
            <article>
              <h3>
                {"Jaisalmer : une cité de grès dans le Thar."}
              </h3>
              <p>
                {"Le fort et les havelis témoignent des anciennes routes commerciales. Une partie de la cité fortifiée demeure habitée : on la visite en respectant ses résidents et la fragilité du patrimoine. Au-delà des excursions dans les dunes, les villages, les points d’eau et les musiques du désert donnent du sens à cette étape. L’éloignement demande de prévoir suffisamment de temps."}
              </p>
            </article>
            <article>
              <h3>
                {"Shekhawati, Bundi et les étapes moins connues."}
              </h3>
              <p>
                {"Mandawa et Nawalgarh sont réputées pour leurs havelis peintes, héritage de familles marchandes. Bundi offre palais, peintures et puits à degrés. Chittorgarh éclaire l’histoire du Mewar ; Ranakpur permet de découvrir l’architecture jaïne. Pushkar et Ajmer rapprochent traditions hindoues et soufies. Ces étapes se choisissent selon vos intérêts, plutôt que comme une liste à compléter."}
              </p>
            </article>
            <article>
              <h3>
                {"Delhi et Agra : comprendre le patrimoine du Nord."}
              </h3>
              <p>
                {"Delhi permet de relier le Qutb Minar, le tombeau de Humayun et les quartiers d’Old Delhi à la capitale contemporaine. À Agra, le Taj Mahal est un mausolée moghol ; le fort d’Agra éclaire la vie et le pouvoir de cette dynastie. Fatehpur Sikri peut compléter cette lecture selon le parcours. Ces étapes enrichissent un voyage au Rajasthan, mais demandent des nuits et du temps de transport supplémentaires : elles ne sont pas des excursions depuis Jaipur."}
              </p>
            </article>
            <article>
              <h3>
                {"Nature : Ranthambore et Bharatpur."}
              </h3>
              <p>
                {"Ranthambore associe forêt, vestiges et observation de la faune, dont le tigre, sans garantie de rencontre. Le parc de Keoladeo, à Bharatpur, intéresse les amateurs d’oiseaux et de marche douce. Les saisons, les zones ouvertes et les disponibilités conditionnent les visites. Un safari ne remplace pas le temps nécessaire aux villes : il ajoute une autre dimension au parcours."}
              </p>
            </article>
          </div>
        </section>
        <section className={"section"} id={"idees-voyage"}>
          <div className={"section-heading"}>
            <div>
              <p className={"eyebrow"}>
                {"POUR IMAGINER VOTRE PARCOURS"}
              </p>
              <h2>
                {"Deux idées de voyage dans cette région."}
              </h2>
            </div>
          </div>
          <div className={"page-cards"}>
            <a className={"page-card"} href={"/parfums-du-sud"}>
              <img src={"/kerala-opt-960.webp"} alt={"Du Tamil Nadu au Kerala"} loading={"lazy"} width={"4032"} height={"2688"} decoding={"async"} srcSet={"/kerala-opt-480.webp 480w, /kerala-opt-960.webp 960w, /kerala-opt-1600.webp 1600w"} sizes={"(max-width: 700px) calc(100vw - 44px), 50vw"} />
              <div>
                <p className={"eyebrow"}>
                  {"12 jours suggérés"}
                </p>
                <h3>
                  {"Du Tamil Nadu au Kerala"}
                </h3>
                <p>
                  {"Des temples aux backwaters, entre culture et douceur."}
                </p>
                <span className={"text-link"}>
                  {"Découvrir ce voyage"}
                </span>
              </div>
            </a>
            <a className={"page-card"} href={"/karnataka"}>
              <img src={"/artisan-reference-opt-946.webp"} alt={"Le Karnataka, terres de royaumes"} loading={"lazy"} width={"946"} height={"570"} decoding={"async"} srcSet={"/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"} sizes={"(max-width: 700px) calc(100vw - 44px), 50vw"} />
              <div>
                <p className={"eyebrow"}>
                  {"Voyage à personnaliser"}
                </p>
                <h3>
                  {"Le Karnataka, terres de royaumes"}
                </h3>
                <p>
                  {"Mysore, Coorg et Hampi, avant Goa."}
                </p>
                <span className={"text-link"}>
                  {"Découvrir ce voyage"}
                </span>
              </div>
            </a>
          </div>
        </section>
        <section className={"page-text section destination-guide"} id={"saveurs"}>
          <div className={"destination-chapter-heading"}>
            <h2>
              {"Goûter le Sud, sans le réduire au dosa."}
            </h2>
            <figure className={"destination-chapter-photo destination-meal-photo"}>
              <img src={"/meal-inde-du-sud-1200.webp"} srcSet={"/meal-inde-du-sud-480.webp 480w, /meal-inde-du-sud-960.webp 960w, /meal-inde-du-sud-1200.webp 1200w"} sizes={"(max-width: 700px) calc(100vw - 44px), 40vw"} alt={"Sadya végétarien du Kerala, servi sur une feuille de bananier."} width={"1200"} height={"900"} loading={"lazy"} decoding={"async"} />
              <figcaption>
                {"Sadya végétarien du Kerala, servi sur une feuille de bananier."}
                <a href={"https://commons.wikimedia.org/wiki/File:Kerala_sadhya.jpg"} target={"_blank"} rel={"noopener noreferrer"}>
                  {"Photo : Joelgeorge181 · CC BY-SA 4.0 · format WebP"}
                </a>
              </figcaption>
            </figure>
          </div>
          <div>
            <p>
              {"Les idlis, dosas, sambars et chutneys constituent de bons premiers repères, mais les recettes changent d’un État à l’autre. Au Tamil Nadu, découvrez un repas de riz et de légumes, le café filtre et les épices du Chettinad. Au Kerala, noix de coco, poissons et épices occupent une place importante ; les appams, le puttu ou une sadya végétarienne montrent d’autres textures et manières de servir."}
            </p>
            <p>
              {"Au Karnataka, les cuisines de Mysuru, de la côte et de Coorg diffèrent. Le bisi bele bath, les dosas et le Mysore pak peuvent ouvrir la découverte. Un marché ou un atelier de cuisine aide à comprendre les ingrédients. Un repas sur feuille de bananier est une expérience à expliquer, pas une obligation de manger à la main. Les choix végétariens sont nombreux ; les allergies se signalent à l’avance."}
            </p>
          </div>
        </section>
        <section className={"page-text section destination-guide destination-culture-chapter"} id={"vie-locale"}>
          <div className={"destination-chapter-heading"}>
            <h2>
              {"Observer, apprendre et rencontrer."}
            </h2>
            <figure className={"destination-chapter-photo"}>
              <img src={"/kerala-original-opt-770.webp"} alt={"Une scène de pêche sur les eaux du Kerala."} width={"770"} height={"700"} loading={"lazy"} decoding={"async"} srcSet={"/kerala-original-opt-480.webp 480w, /kerala-original-opt-770.webp 770w"} sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} />
              <figcaption>
                {"Une scène de pêche sur les eaux du Kerala."}
              </figcaption>
            </figure>
            <figure className={"destination-chapter-photo destination-culture-photo"}>
              <img src={"/culture-inde-du-sud-1200.webp"} srcSet={"/culture-inde-du-sud-480.webp 480w, /culture-inde-du-sud-960.webp 960w, /culture-inde-du-sud-1200.webp 1200w"} sizes={"(max-width: 700px) calc(100vw - 44px), 44vw"} alt={"Artistes de kathakali au Kerala : costumes, gestes et récits."} width={"1200"} height={"873"} loading={"lazy"} decoding={"async"} />
              <figcaption>
                {"Artistes de kathakali au Kerala : costumes, gestes et récits."}
                <a href={"https://commons.wikimedia.org/wiki/File:Kathakali_1(Kerala).jpg"} target={"_blank"} rel={"noopener noreferrer"}>
                  {"Photo : Jijojoygd · CC BY-SA 4.0 · format WebP"}
                </a>
              </figcaption>
            </figure>
          </div>
          <div>
            <p>
              {"Le bharatanatyam et la musique carnatique appartiennent à de riches traditions du pays tamoul ; le kathakali est associé au Kerala. Les bronziers, tisserands, sculpteurs et fabricants de carreaux transmettent aussi des savoir-faire. Un atelier doit laisser les artisans travailler et rémunérer correctement leur temps. Dans les villages des backwaters, la pêche, les déplacements et l’agriculture font partie d’une vie quotidienne réelle."}
            </p>
            <p>
              {"Le tamoul, le malayalam et le kannada sont trois langues différentes. Les usages religieux et les cuisines le sont également. Dans les temples, prévoyez une tenue couvrante, retirez vos chaussures lorsque c’est demandé et suivez les règles propres à chaque lieu. Pongal et Onam permettent d’approcher des traditions de récolte et de célébration, si les dates de votre séjour correspondent."}
            </p>
          </div>
        </section>
        <section className={"page-text section destination-guide"} id={"preparer"}>
          <h2>
            {"Quelle saison, quelle durée ?"}
          </h2>
          <div>
            <p>
              {"Le Sud a plusieurs régimes de pluie. Le Kerala et la côte occidentale reçoivent une grande partie de la mousson du sud-ouest entre juin et septembre. Le Tamil Nadu peut connaître de fortes pluies pendant la mousson du nord-est, surtout en octobre et novembre. Décembre à mars est souvent adapté à de nombreux parcours, avec des nuances selon les côtes, les reliefs et les activités."}
            </p>
            <p>
              {"Pour environ douze jours, choisissez un fil conducteur : du Tamil Nadu au Kerala, ou un parcours au Karnataka. Pour combiner les trois États sans multiplier les longues journées, davantage de temps est préférable. Un séjour ayurvédique demande une organisation spécifique et ne se confond pas avec une simple pause de bien-être. Nous ajustons les étapes aux distances, à la chaleur et au temps que vous souhaitez consacrer aux rencontres."}
            </p>
          </div>
        </section>
        <section className={"page-text section destination-guide destination-guide-sources"} id={"reperes"}>
          <h2>
            {"Pour approfondir votre découverte."}
          </h2>
          <div>
            <p>
              {"Ces repères s’appuient notamment sur les organismes publics du tourisme et du patrimoine. Les accès, les horaires et les conditions saisonnières sont vérifiés pour votre parcours."}
            </p>
            <nav aria-label={"Sources et guides utiles"}>
              <a href={"https://www.tamilnadutourism.tn.gov.in/plan-your-trip/tamil-nadu-at-a-glance"} target={"_blank"} rel={"noopener noreferrer"}>
                {"Tamil Nadu : géographie"}
              </a>
              <a href={"https://keralahouse.kerala.gov.in/about-the-state-of-kerala"} target={"_blank"} rel={"noopener noreferrer"}>
                {"Kerala : repères géographiques"}
              </a>
              <a href={"https://kla.kar.nic.in/council/karnataka.htm"} target={"_blank"} rel={"noopener noreferrer"}>
                {"Karnataka : territoire"}
              </a>
              <a href={"https://www.incredibleindia.gov.in/en/tamil-nadu"} target={"_blank"} rel={"noopener noreferrer"}>
                {"Tamil Nadu : patrimoine"}
              </a>
              <a href={"https://www.incredibleindia.gov.in/en/kerala"} target={"_blank"} rel={"noopener noreferrer"}>
                {"Kerala : découvertes"}
              </a>
              <a href={"https://www.incredibleindia.gov.in/en/karnataka"} target={"_blank"} rel={"noopener noreferrer"}>
                {"Karnataka : découvertes"}
              </a>
              <a href={"/quand-partir-inde"}>
                {"Quand partir en Inde ?"}
              </a>
              <a href={"/conseils-pratiques"}>
                {"Conseils pratiques pour votre voyage"}
              </a>
            </nav>
          </div>
        </section>
        <section className={"page-cta section"}>
          <p className={"eyebrow"}>
            {"LA SUITE S’ÉCRIT AVEC VOUS"}
          </p>
          <h2>
            {"Et si nous en parlions ?"}
          </h2>
          <p>
            {"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent."}
          </p>
          <a className={"button gold"} href={"/creer-mon-voyage?envie=Tamil%20Nadu%20%C2%B7%20Kerala%20%C2%B7%20Karnataka"}>
            {"Créons votre voyage"}
          </a>
        </section>
        <section className={"why-indeora section"} aria-label={"Pourquoi voyager avec Indeora"}>
          <div className={"why-heading"}>
            <div>
              <p className={"eyebrow"}>
                {"L’ATTENTION INDEORA"}
              </p>
              <h2>
                {"Pourquoi voyager "}
                <em>
                  {"avec Indeora ?"}
                </em>
              </h2>
            </div>
            <a className={"text-link"} href={"/a-propos"}>
              {"Rencontrer notre équipe →"}
            </a>
          </div>
          <div className={"why-grid"}>
            <article>
              <span className={"why-illustration why-illustration-1"} aria-hidden={"true"}>
              </span>
              <h3>
                {"Experts locaux"}
              </h3>
              <p>
                {"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."}
              </p>
            </article>
            <article>
              <span className={"why-illustration why-illustration-2"} aria-hidden={"true"}>
              </span>
              <h3>
                {"Voyages sur mesure"}
              </h3>
              <p>
                {"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."}
              </p>
            </article>
            <article>
              <span className={"why-illustration why-illustration-3"} aria-hidden={"true"}>
              </span>
              <h3>
                {"Guides privés"}
              </h3>
              <p>
                {"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."}
              </p>
            </article>
            <article>
              <span className={"why-illustration why-illustration-4"} aria-hidden={"true"}>
              </span>
              <h3>
                {"Assistance voyage 24h/24 et 7j/7"}
              </h3>
              <p>
                {"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."}
              </p>
            </article>
          </div>
        </section>
      </main>
      <footer className={"refined-footer"}>
        <div className={"footer-columns"}>
          <div className={"footer-story"}>
            <span className={"footer-rule"}>
            </span>
            <h2>
              {"Votre passage vers l’Inde"}
            </h2>
            <p>
              {"Voyages sur mesure en Inde,"}
              <br />
              {"imaginés par une équipe locale"}
              <br />
              {"francophone."}
            </p>
            <a className={"footer-brand"} href={"/"}>
              <img src={"/indeora-logo-lossless.webp"} alt={"Indeora Voyages · Voyage autrement"} width={"6276"} height={"2779"} decoding={"async"} />
            </a>
            <nav className={"footer-social"} aria-label={"Réseaux sociaux"}>
              <a href={"https://www.facebook.com/media/set/?vanity=indeoravoyages&set=a.2006487319457629"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Indeora Voyages sur Facebook"}>
                <img src={"/brand-facebook.svg"} alt={"Facebook"} width={"24"} height={"24"} loading={"lazy"} />
              </a>
              <a href={"https://www.instagram.com/indeoravoyages/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Indeora Voyages sur Instagram"}>
                <img src={"/brand-instagram.svg"} alt={"Instagram"} width={"24"} height={"24"} loading={"lazy"} />
              </a>
            </nav>
          </div>
          <nav aria-label={"Voyages et destinations"}>
            <h3>
              {"Explorer"}
            </h3>
            <a href={"/destinations"}>
              {"Nos destinations"}
            </a>
            <a href={"/voyages"}>
              {"La collection"}
            </a>
            <a href={"/inspirations"}>
              {"Inspirations & festivals"}
            </a>
            <a href={"/voyage-sur-mesure"}>
              {"Voyage sur mesure"}
            </a>
            <a href={"/yoga-ayurveda"}>
              {"Yoga & Ayurveda"}
            </a>
            <a href={"/esprit-indeora"}>
              {"L’esprit Indeora"}
            </a>
          </nav>
          <nav aria-label={"Agence et préparation"}>
            <h3>
              {"Préparer votre voyage"}
            </h3>
            <a href={"/a-propos"}>
              {"Qui sommes-nous ?"}
            </a>
            <a href={"/experiences"}>
              {"Notre façon de voyager"}
            </a>
            <a href={"/conseils-pratiques"}>
              {"Conseils pratiques"}
            </a>
            <a href={"/conditions-de-voyage"}>
              {"Conditions de voyage"}
            </a>
            <a href={"/faq"}>
              {"Questions fréquentes"}
            </a>
            <a href={"/plan-du-site"}>
              {"Toutes les pages"}
            </a>
          </nav>
          <div className={"footer-contact"}>
            <h3>
              {"Parlons de votre projet"}
            </h3>
            <p>
              {"France & Inde"}
              <br />
              {"Des échanges en français,"}
              <br />
              {"une équipe sur le terrain."}
            </p>
            <a className={"text-link"} href={"mailto:bonjour@indeoravoyages.com"}>
              {"ÉCRIRE À NOTRE ÉQUIPE"}
            </a>
            <a className={"footer-email"} href={"mailto:bonjour@indeoravoyages.com"}>
              {"bonjour@indeoravoyages.com"}
            </a>
            <div className={"footer-phones"}>
              <a href={"https://wa.me/919351421959"}>
                {"Vishnu · Inde"}
                <br />
                <strong>
                  {"+91 93514 21959"}
                </strong>
              </a>
              <a href={"https://wa.me/33754376640"}>
                {"Xavier · France"}
                <br />
                <strong>
                  {"+33 7 54 37 66 40"}
                </strong>
              </a>
              <a href={"mailto:xavier@indeoravoyages.com"}>
                {"xavier@indeoravoyages.com"}
              </a>
            </div>
          </div>
        </div>
        <div className={"recognition-row"} aria-label={"Organismes et programmes"}>
          <div className={"recognition-logos"}>
            <img src={"/logo-tids.png"} alt={"IATA TIDS"} loading={"lazy"} width={"180"} height={"180"} decoding={"async"} />
            <img src={"/logo-msme.png"} alt={"MSME"} loading={"lazy"} width={"180"} height={"180"} decoding={"async"} />
            <img src={"/logo-startup.png"} alt={"Startup India"} loading={"lazy"} width={"180"} height={"180"} decoding={"async"} />
          </div>
          <a className={"recognition-back-top"} href={"#page-top"}>
            {"Retour en haut"}
          </a>
        </div>
        <div className={"footer-bottom"}>
          <div className={"footer-meta"}>
            <p>
              {"© 2026 Indeora Voyages Private Limited · Tous droits réservés"}
            </p>
            <a href={"https://www.indeoravoyages.com"} target={"_blank"} rel={"noopener"}>
              {"indeoravoyages.com"}
            </a>
            <span>
              {"FR · Français"}
            </span>
          </div>
          <nav className={"footer-legal-nav"} aria-label={"Informations et liens légaux"}>
            <a href={"/plan-du-site"}>
              {"Plan du site"}
            </a>
            <a href={"/conditions-de-voyage"}>
              {"Conditions de vente"}
            </a>
            <a href={"/cookies"}>
              {"Cookies"}
            </a>
            <a href={"/mentions-legales-cgu"}>
              {"Mentions légales & CGU"}
            </a>
            <button type={"button"} className={"cookie-settings-link"}>
              {"Préférences cookies"}
            </button>
          </nav>
        </div>
        <details className={"credits"}>
          <summary>
            {"Crédits photographiques"}
          </summary>
          <p>
            {"Portraits, visuels yoga et carte : repris du site Indeora Voyages fourni comme référence. Visuels illustratifs pour les séjours de bien-être."}
          </p>
          <p>
            {"Photographies additionnelles recadrées : Ladakh, "}
            <a href={"https://commons.wikimedia.org/wiki/File:Thiksey_Monastery,_Ladakh,_India_(2011).jpg"}>
              {"Siddharthguj"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by/3.0/"}>
              {"CC BY 3.0"}
            </a>
            {" ; Varanasi, "}
            <a href={"https://commons.wikimedia.org/wiki/File:Varanasi_ghats_from_opposite_bank_of_Ganges.jpg"}>
              {"neverbutterfly"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by/2.0/"}>
              {"CC BY 2.0"}
            </a>
            {" ; Holi, "}
            <a href={"https://commons.wikimedia.org/wiki/File:Holi_festival%E2%80%94colors,_joy,_and_the_spirit_of_togetherness.jpg"}>
              {"Imghosh anjan"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by-sa/4.0/"}>
              {"CC BY-SA 4.0"}
            </a>
            {"."}
          </p>
          <p>
            {"Visuels de référence extraits de la capture et de l’enregistrement fournis. Taj Mahal : "}
            <a href={"https://commons.wikimedia.org/wiki/File:Taj_Mahal_from_Mehtab_Bagh_3.jpg"}>
              {"Rangan Datta Wiki"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by-sa/4.0/"}>
              {"CC BY-SA 4.0"}
            </a>
            {". Jaipur : "}
            <a href={"https://commons.wikimedia.org/wiki/File:Hawa_Mahal_east_facade_(14-07-2022).jpg"}>
              {"Chainwit."}
            </a>
            {", CC BY-SA 4.0. Kerala : "}
            <a href={"https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_River,_India.jpg"}>
              {"Vyacheslav Argenberg"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by/4.0/"}>
              {"CC BY 4.0"}
            </a>
            {". Cadrages adaptés."}
          </p>
        </details>
      </footer>
      <a className={"floating-contact"} href={"/creer-mon-voyage"}>
        <span>
          {"Votre voyage commence ici"}
        </span>
        <strong>
          {"PARLONS-EN"}
        </strong>
      </a>
    </>
  );
}
