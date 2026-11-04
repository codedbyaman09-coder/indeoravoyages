export default function Page({ pageSettings = {} }) {
  const getStyleObj = (s) => {
    if (!s) return undefined;
    const style = {};
    let hasProp = false;
    Object.keys(s).forEach((key) => {
      if (s[key] !== undefined && s[key] !== null && s[key] !== '') {
        style[key] = s[key];
        hasProp = true;
      }
    });
    return hasProp ? style : undefined;
  };

  const hero = pageSettings['page_onam_hero'] || {
    breadcrumbHome: "Accueil",
    breadcrumbDestinations: "Inspirations",
    breadcrumbText: "Onam, le Kerala en partage — voyage autour des festivals en Inde",
    image: "/kerala-opt-1600.webp",
    imageAlt: "Onam, le Kerala en partage",
    eyebrow: "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    title: "Onam, le Kerala en partage",
    desc: "Au Kerala, Onam réunit traditions, décors floraux et repas de fête. Une découverte de la culture locale à travers ses gestes et ses saveurs."
  };

  const heroTheme = pageSettings['page_onam_theme_hero'] || null;

  const postage = pageSettings['page_onam_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = pageSettings['page_onam_theme_postage'] || null;

  const guideIntroTheme = pageSettings['page_onam_theme_guide_intro'] || null;

  const guideIntro = pageSettings['page_onam_guide_intro'] || {
    eyebrow: "COMPRENDRE AVANT DE PARTIR",
    title: "Onam : les repères essentiels",
    desc: "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    fact1_label: "PÉRIODE HABITUELLE",
    fact1_value: "Août–septembre",
    fact2_label: "OÙ VOYAGER",
    fact2_value: "Kerala",
    fact3_label: "À PRÉVOIR",
    fact3_value: "Dates à confirmer pour votre année"
  };

  const navLinks = pageSettings['page_onam_nav'] || [
    { label: "Origines", url: "#origines" },
    { label: "Quand", url: "#quand" },
    { label: "Traditions", url: "#traditions" },
    { label: "Importance", url: "#importance" },
    { label: "Saveurs", url: "#saveurs" },
    { label: "Le déroulement", url: "#le-deroulement" },
    { label: "Les lieux", url: "#les-lieux" },
    { label: "Repères pratiques", url: "#reperes-pratiques" },
    { label: "Votre visite", url: "#votre-visite" },
    { label: "Sources officielles", url: "#sources-officielles" }
  ];

  const navTheme = pageSettings['page_onam_theme_nav'] || null;

  const cta = pageSettings['page_onam_cta'] || {
    eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
    title: "Et si nous en parlions ?",
    desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    buttonText: "Créons votre voyage",
    buttonLink: "/creer-mon-voyage?envie=Onam,%20le%20Kerala%20en%20partage"
  };

  const why = pageSettings['page_onam_why'] || {
    eyebrow: "L’ATTENTION INDEORA",
    title_start: "Pourquoi voyager ",
    title_em: "avec Indeora ?",
    linkText: "Rencontrer notre équipe →",
    linkUrl: "/a-propos",
    box1_title: "Experts locaux",
    box1_desc: "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
    box2_title: "Voyages sur mesure",
    box2_desc: "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
    box3_title: "Guides privés",
    box3_desc: "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
    box4_title: "Assistance voyage 24h/24 et 7j/7",
    box4_desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
  };

  const ctaTheme = pageSettings['page_onam_theme_cta'] || null;
  const whyTheme = pageSettings['page_onam_theme_why'] || null;

  const articles = pageSettings['page_onam_articles'] || {
  "origines": {
    "eyebrow": "ONAM",
    "title": "Le nom, les origines et les récits.",
    "desc1": "Onam est une grande fête culturelle du Kerala, liée aux récoltes et au mois de Chingam du calendrier malayalam. Son jour central, Thiruvonam, porte le nom d'un repère astral de ce calendrier. Onam associe un récit traditionnel, des gestes de bienvenue et des retrouvailles ; le nom désigne toute une période festive, et pas seulement un déjeuner.",
    "desc2": "Selon la légende, Mahabali est un roi généreux dont le règne est associé à la prospérité. Vishnu se présente sous la forme de Vamana et demande l'espace que peuvent couvrir trois pas. Après avoir couvert les mondes, il reçoit du roi son propre engagement. Mahabali obtient de revenir visiter son peuple : Onam célèbre ce retour. Il s'agit d'un récit religieux transmis, pas d'une biographie historique établie."
  },
  "quand": {
    "eyebrow": "ONAM",
    "title": "Quand la fête a-t-elle lieu ?",
    "desc": "Les dix jours habituels vont d'Atham à Thiruvonam, généralement en août ou septembre. Thiruvonam est le point culminant, mais les manifestations locales peuvent avoir lieu avant ou après. Les courses de bateaux possèdent leurs propres calendriers : ne supposez pas qu'une course célèbre tombe le jour de votre repas d'Onam. Consultez Kerala Tourism pour l'édition concernée."
  },
  "traditions": {
    "eyebrow": "ONAM",
    "title": "Ce que l'on peut voir et comprendre.",
    "image": "/festival-onam-960.webp",
    "imageAlt": "Pookkalam, composition florale réalisée pour Onam",
    "captionText": "Pookkalam, composition florale réalisée pour Onam.",
    "authorName": "Ymchaitu",
    "authorLink": "#",
    "licenseName": "CC BY-SA 3.0",
    "licenseLink": "#",
    "captionNote": "WebP, sans recadrage.",
    "desc": "Les pookkalams, compositions florales, décorent les seuils et évoluent pendant la fête. Les traditions peuvent aussi inclure des danses, des processions et, selon le lieu et le programme, des jeux ou des courses de bateaux. La fête a une dimension familiale importante : une scène publique permet d'observer, tandis qu'une rencontre dans une maison se prépare avec ses habitants."
  },
  "importance": {
    "eyebrow": "ONAM",
    "title": "Pourquoi cette fête compte.",
    "desc": "Onam exprime l'idée d'accueil, de prospérité partagée et de mémoire collective. Il occupe une place importante dans l'identité culturelle du Kerala et réunit des personnes de diverses communautés. Les gestes les plus simples — choisir les fleurs, préparer les plats, accueillir les proches — aident à comprendre ce sentiment d'appartenance mieux qu'une succession de spectacles."
  },
  "saveurs": {
    "eyebrow": "ONAM",
    "title": "Les saveurs et les moments de partage.",
    "image": "/meal-inde-du-sud-960.webp",
    "imageAlt": "Sadya végétarienne du Kerala, servie sur feuille de bananier",
    "captionText": "Sadya végétarienne du Kerala, servie sur feuille de bananier. Photographie de la tradition culinaire.",
    "authorName": "Joelgeorge181",
    "authorLink": "#",
    "licenseName": "CC BY-SA 4.0",
    "licenseLink": "#",
    "captionNote": "WebP.",
    "desc": "L'Onasadya est un repas végétarien de fête servi traditionnellement sur feuille de bananier. Riz, légumes, préparations à la noix de coco, condiments et payasam composent un ensemble dont le nombre de plats varie. Le Kerala propose de nombreuses recettes : un accompagnement permet d'expliquer l'ordre du service et les saveurs, sans imposer de manger à la main. Les allergies doivent être signalées."
  },
  "deroulement": {
    "eyebrow": "ONAM",
    "title": "Mahabali, le retour d'un roi et l'accueil",
    "sub1_title": "Le récit de Vamana",
    "sub1_desc": "Dans un récit associé à Onam, le roi Mahabali règne avec générosité. Vishnu se présente sous la forme de Vamana et demande une portion de terre mesurée par trois pas. Le récit conduit au départ du roi, qui obtient de revenir visiter son peuple. Onam célèbre ce retour. Il s'agit d'une tradition mythologique : on ne présente pas Mahabali comme un souverain dont le règne serait daté historiquement.",
    "sub2_title": "Une mémoire de prospérité",
    "sub2_desc": "L'évocation d'un royaume juste et prospère donne du sens à l'accueil, au repas et aux retrouvailles. Onam est devenu une grande célébration de l'identité du Kerala, vécue au-delà d'un seul cadre domestique ou religieux. Les familles, écoles, associations et communautés de la diaspora peuvent lui donner des formes différentes. Le visiteur découvre donc aussi une culture de l'hospitalité.",
    "sub3_title": "Atham et Thiruvonam",
    "sub3_desc": "La période commence à Atham et culmine à Thiruvonam dans le mois de Chingam du calendrier malayalam. Cette succession explique les préparatifs étalés sur plusieurs jours. Le tapis de fleurs, ou pookalam, est un geste visible de l'accueil. Son dessin et son ampleur varient : les concours publics et les réalisations familiales n'ont pas nécessairement le même sens ni les mêmes contraintes."
  },
  "lieux": {
    "eyebrow": "ONAM",
    "title": "Le Kerala à travers ses gestes de fête",
    "sub1_title": "Le repas sur feuille de bananier",
    "sub1_desc": "La sadya réunit plusieurs préparations végétariennes servies sur une feuille de bananier. Riz, légumes, condiments et desserts composent un ensemble dont l'ordre et les saveurs font partie de l'expérience. Le nombre de plats varie ; il n'existe pas un menu unique imposé à toutes les familles. Demandez comment commencer et goûtez progressivement plutôt que de vouloir identifier chaque préparation avant de manger.",
    "sub2_title": "Fleurs, arts et rendez-vous publics",
    "sub2_desc": "Les décors floraux et les manifestations artistiques sont de bonnes portes d'entrée. Les courses de bateaux et le Pulikali possèdent des lieux et des programmes spécifiques : ils ne se déroulent pas dans chaque ville le jour de Thiruvonam. Pour voir un événement précis, vérifiez son calendrier séparément. Une photographie d'une course de bateaux ne suffit pas à annoncer qu'elle sera incluse dans votre séjour."
  },
  "reperes": {
    "eyebrow": "ONAM",
    "title": "Vivre Onam sans courir d'un événement à l'autre",
    "sub1_title": "Choisir une base",
    "sub1_desc": "Kochi, Thrissur ou Thiruvananthapuram donnent accès à des cadres urbains différents. Les backwaters permettent une autre découverte du Kerala, mais ne garantissent pas la présence d'une célébration publique à proximité de l'hébergement. Choisissez d'abord le type de rencontre souhaitée, puis le lieu de séjour. Une invitation familiale nécessite un accord préparé et ne doit pas être traitée comme une visite libre.",
    "sub2_title": "La météo et le respect du repas",
    "sub2_desc": "Août et septembre peuvent encore apporter des pluies ; gardez une solution abritée et un programme souple. Pour la sadya, indiquez à l'avance les allergies et les restrictions alimentaires : végétarien ne signifie pas sans produits laitiers ou sans allergènes. Une pause autour d'un repas bien préparé peut donner plus de compréhension qu'une longue journée de déplacements entre scènes de fête."
  },
  "visite": {
    "eyebrow": "ONAM",
    "title": "Vivre la fête à votre rythme.",
    "desc1": "Choisissez une expérience principale : découverte d'un pookkalam, repas de sadya ou manifestation culturelle dont la date est confirmée. Une étape à Kochi peut se combiner avec les backwaters, mais les déplacements demandent du temps. Pour une course, vérifiez le site, les places et le programme ; la présence au Kerala pendant Onam ne garantit pas d'en voir une.",
    "desc2": "La période peut être pluvieuse : gardez une alternative abritée et évitez d'enchaîner trop de trajets. Demandez avant de photographier une décoration privée ou une famille. Une sadya réservée dans un restaurant est différente d'un repas dans une maison ; les deux peuvent être intéressants si le cadre est présenté honnêtement. Laissez un temps calme après le repas pour apprécier la journée."
  },
  "sources": {
    "eyebrow": "POUR ALLER PLUS LOIN",
    "title": "Sources officielles et informations utiles.",
    "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
    "link1_label": "Kerala Tourism · légende de Mahabali",
    "link1_url": "#",
    "link2_label": "Kerala Tourism · calendrier de Thiruvonam",
    "link2_url": "#",
    "link3_label": "Kerala Tourism · découvrir l'Onasadya",
    "link3_url": "#"
  },
  "split": {
    "title": "Un voyage, pas seulement un événement.",
    "desc1": "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
    "desc2": "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
  },
  "context": {
    "eyebrow": "LE REGARD INDEORA",
    "title": "Le Kerala à travers ses gestes.",
    "desc": "Les compositions florales, les repas et les manifestations culturelles apportent plusieurs regards sur Onam. Une étape peut se relier à Kochi ou aux backwaters.",
    "aside_eyebrow": "POUR BIEN LE VIVRE",
    "aside_desc": "Le programme dépend de la localité et des dates retenues. Les rencontres et repas particuliers ne sont inclus que lorsqu’ils sont confirmés avec les prestataires.",
    "aside_link_text": "Imaginer mon voyage autour de cette fête",
    "aside_link_url": "/creer-mon-voyage?envie=onam"
  }
};

  const articlesTheme = pageSettings['page_onam_theme_articles'] || null;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>

      <main id="main-content">
        <section
          className="page-hero"
          style={getStyleObj(heroTheme?.section)}
        >
          <nav
            className="hero-breadcrumbs"
            aria-label="Fil d’Ariane"
            style={getStyleObj(heroTheme?.breadcrumbs)}
          >
            <a href="/">{hero.breadcrumbHome || 'Accueil'}</a>
            <span>/</span>
            {hero.breadcrumbDestinations && (
              <>
                <a href="/inspirations">{hero.breadcrumbDestinations}</a>
                <span>/</span>
              </>
            )}
            <span>
              {hero.breadcrumbText || 'Onam, le Kerala en partage — voyage autour des festivals en Inde'}
            </span>
          </nav>

          <img
            src={hero.image || '/kerala-opt-1600.webp'}
            alt={hero.imageAlt || "Onam, le Kerala en partage"}
            width={4032}
            height={2688}
            decoding="async"
            fetchPriority="high"
            sizes="100vw"
            style={getStyleObj(heroTheme?.image)}
          />

          <div
            className="hero-page-copy"
            style={getStyleObj(heroTheme?.content)}
          >
            <p
              className="eyebrow"
              style={getStyleObj(heroTheme?.eyebrow)}
            >
              {hero.eyebrow}
            </p>

            <h1 style={getStyleObj(heroTheme?.title)}>
              {hero.title}
            </h1>

            <p style={getStyleObj(heroTheme?.desc)}>
              {hero.desc}
            </p>
          </div>
        </section>

        <section
          className="postage-strip"
          aria-label="Notre signature"
          style={getStyleObj(postageTheme?.section)}
        >
          <div
            className="postage-copy"
            style={getStyleObj(postageTheme?.copy)}
          >
            <p
              className="eyebrow"
              style={getStyleObj(postageTheme?.eyebrow)}
            >
              {postage.eyebrow}
            </p>
            <h2 style={getStyleObj(postageTheme?.title)}>
              {postage.title}
            </h2>
            <p style={getStyleObj(postageTheme?.desc)}>
              {postage.desc}
            </p>
          </div>
          <div
            className="postage-seal original-indeora-stamp"
            aria-hidden="true"
            style={getStyleObj(postageTheme?.seal)}
          ></div>
        </section>

        <section className="festival-guide-intro" style={getStyleObj(guideIntroTheme?.section)}>
          <div className="fgi-container" style={getStyleObj(guideIntroTheme?.container)}>
            <p className="eyebrow" style={getStyleObj(guideIntroTheme?.eyebrow)}>{guideIntro.eyebrow}</p>
            <h2 style={getStyleObj(guideIntroTheme?.title)}>{guideIntro.title}</h2>
            <p className="fgi-description" style={getStyleObj(guideIntroTheme?.desc)}>{guideIntro.desc}</p>

            <hr className="fgi-divider" />

            <nav
              className="fgi-index"
              aria-label="Sommaire de cette page"
              style={getStyleObj(navTheme?.nav)}
            >
              <span
                className="fgi-index-label"
                style={getStyleObj(navTheme?.label)}
              >
                DANS CETTE PAGE
              </span>
              {navLinks.map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  style={getStyleObj(navTheme?.link)}
                >
                  {item.label}
                </a>
              ))}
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
              font-size: 11px;
              font-weight: 600;
              letter-spacing: 1px;
              color: #8c827a;
              text-transform: uppercase;
              margin-right: 8px;
            }
            .fgi-index a {
              color: #3b3a36;
              text-decoration: none;
              font-size: 14px;
              border-bottom: 1px solid #d4cfc5;
              padding-bottom: 2px;
            }
            .fgi-index a:hover {
              color: #242727;
              border-bottom-color: #242727;
            }
            @media (max-width: 900px) {
              .festival-guide-intro {
                padding: 60px 5vw 30px;
              }
              .festival-guide-intro h2 {
                font-size: 34px;
              }
            }
          `}</style>
        </section>

        <div
          className="journey-facts"
          style={{
            display: 'block',
            width: '100%',
            backgroundColor: '#303737',
            padding: '26px 0',
            ...(guideIntroTheme?.factsContainer ? {
              ...(guideIntroTheme.factsContainer.backgroundColor ? { backgroundColor: guideIntroTheme.factsContainer.backgroundColor } : {}),
              ...(guideIntroTheme.factsContainer.margin ? { margin: guideIntroTheme.factsContainer.margin } : {}),
              ...(guideIntroTheme.factsContainer.padding ? { padding: guideIntroTheme.factsContainer.padding } : {}),
              ...(guideIntroTheme.factsContainer.border ? { border: guideIntroTheme.factsContainer.border } : {}),
              ...(guideIntroTheme.factsContainer.borderRadius ? { borderRadius: guideIntroTheme.factsContainer.borderRadius } : {}),
              ...(guideIntroTheme.factsContainer.width ? { width: guideIntroTheme.factsContainer.width } : {}),
              ...(guideIntroTheme.factsContainer.gap ? { gap: guideIntroTheme.factsContainer.gap } : {})
            } : {})
          }}
        >
          <div
            className="jf-container"
            style={{
              width: '86%',
              maxWidth: 'none',
              margin: '0 auto',
              padding: 0,
              border: 'none',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 0
            }}
          >
            <div
              className="jf-item jf-item-1"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: (guideIntroTheme?.fact1Label?.textAlign === 'right' || guideIntroTheme?.fact1Value?.textAlign === 'right' || guideIntroTheme?.fact1Item?.alignItems === 'flex-end') ? 'flex-end' : (guideIntroTheme?.fact1Label?.textAlign === 'center' || guideIntroTheme?.fact1Value?.textAlign === 'center' || guideIntroTheme?.fact1Item?.alignItems === 'center') ? 'center' : 'flex-start',
                minWidth: 0,
                gap: '16px',
                border: 'none',
                padding: 0,
                ...getStyleObj(guideIntroTheme?.factItem),
                ...getStyleObj(guideIntroTheme?.fact1Item)
              }}
            >
              <span
                style={{
                  color: '#ddb77e',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '1px',
                  lineHeight: '1.3',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  display: 'block',
                  ...(guideIntroTheme?.fact1Label || guideIntroTheme?.factLabel ? {
                    ...getStyleObj(guideIntroTheme?.factLabel),
                    ...getStyleObj(guideIntroTheme?.fact1Label)
                  } : {})
                }}
              >
                {guideIntro.fact1_label || "PÉRIODE HABITUELLE"}
              </span>
              <strong
                style={{
                  color: '#ffffff',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '16px',
                  fontWeight: 400,
                  lineHeight: '1.4',
                  whiteSpace: 'nowrap',
                  marginTop: 0,
                  display: 'block',
                  ...(guideIntroTheme?.fact1Value || guideIntroTheme?.factValue ? {
                    ...getStyleObj(guideIntroTheme?.factValue),
                    ...getStyleObj(guideIntroTheme?.fact1Value)
                  } : {})
                }}
              >
                {guideIntro.fact1_value || "Août–septembre"}
              </strong>
            </div>

            <div
              className="jf-item jf-item-2"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: (guideIntroTheme?.fact2Label?.textAlign === 'right' || guideIntroTheme?.fact2Value?.textAlign === 'right' || guideIntroTheme?.fact2Item?.alignItems === 'flex-end') ? 'flex-end' : (guideIntroTheme?.fact2Label?.textAlign === 'center' || guideIntroTheme?.fact2Value?.textAlign === 'center' || guideIntroTheme?.fact2Item?.alignItems === 'center') ? 'center' : 'flex-start',
                minWidth: 0,
                gap: '16px',
                border: 'none',
                padding: 0,
                ...getStyleObj(guideIntroTheme?.factItem),
                ...getStyleObj(guideIntroTheme?.fact2Item)
              }}
            >
              <span
                style={{
                  color: '#ddb77e',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '1px',
                  lineHeight: '1.3',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  display: 'block',
                  ...(guideIntroTheme?.fact2Label || guideIntroTheme?.factLabel ? {
                    ...getStyleObj(guideIntroTheme?.factLabel),
                    ...getStyleObj(guideIntroTheme?.fact2Label)
                  } : {})
                }}
              >
                {guideIntro.fact2_label || "OÙ VOYAGER"}
              </span>
              <strong
                style={{
                  color: '#ffffff',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '16px',
                  fontWeight: 400,
                  lineHeight: '1.4',
                  whiteSpace: 'nowrap',
                  marginTop: 0,
                  display: 'block',
                  ...(guideIntroTheme?.fact2Value || guideIntroTheme?.factValue ? {
                    ...getStyleObj(guideIntroTheme?.factValue),
                    ...getStyleObj(guideIntroTheme?.fact2Value)
                  } : {})
                }}
              >
                {guideIntro.fact2_value || "Kerala"}
              </strong>
            </div>

            <div
              className="jf-item jf-item-3"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: (guideIntroTheme?.fact3Label?.textAlign === 'right' || guideIntroTheme?.fact3Value?.textAlign === 'right' || guideIntroTheme?.fact3Item?.alignItems === 'flex-end') ? 'flex-end' : (guideIntroTheme?.fact3Label?.textAlign === 'center' || guideIntroTheme?.fact3Value?.textAlign === 'center' || guideIntroTheme?.fact3Item?.alignItems === 'center') ? 'center' : 'flex-start',
                minWidth: 0,
                gap: '16px',
                border: 'none',
                padding: 0,
                ...getStyleObj(guideIntroTheme?.factItem),
                ...getStyleObj(guideIntroTheme?.fact3Item)
              }}
            >
              <span
                style={{
                  color: '#ddb77e',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '1px',
                  lineHeight: '1.3',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  display: 'block',
                  ...(guideIntroTheme?.fact3Label || guideIntroTheme?.factLabel ? {
                    ...getStyleObj(guideIntroTheme?.factLabel),
                    ...getStyleObj(guideIntroTheme?.fact3Label)
                  } : {})
                }}
              >
                {guideIntro.fact3_label || "À PRÉVOIR"}
              </span>
              <strong
                style={{
                  color: '#ffffff',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '16px',
                  fontWeight: 400,
                  lineHeight: '1.4',
                  whiteSpace: 'nowrap',
                  marginTop: 0,
                  display: 'block',
                  ...(guideIntroTheme?.fact3Value || guideIntroTheme?.factValue ? {
                    ...getStyleObj(guideIntroTheme?.factValue),
                    ...getStyleObj(guideIntroTheme?.fact3Value)
                  } : {})
                }}
              >
                {guideIntro.fact3_value || "Dates à confirmer pour votre année"}
              </strong>
            </div>
          </div>
          <style>{`
  .journey-facts {
    display: block !important;
    width: 100% !important;
    box-sizing: border-box !important;
    background-color: #303737;
    padding: 26px 0;
    border: none !important;
    margin: 0 !important;
  }
  .journey-facts .jf-container {
    width: 86% !important;
    max-width: none !important;
    margin: 0 auto !important;
    padding: 0 !important;
    border: none !important;
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    align-items: start !important;
    gap: 0 !important;
    box-sizing: border-box !important;
  }
  .journey-facts .jf-item {
    padding: 0 !important;
    border: none !important;
    background: transparent !important;
    display: flex !important;
    flex-direction: column !important;
    box-sizing: border-box !important;
    gap: 16px !important;
  }
  .journey-facts .jf-item-1 {
    align-items: flex-start !important;
    text-align: left !important;
  }
  .journey-facts .jf-item-2 {
    align-items: center !important;
    text-align: center !important;
  }
  .journey-facts .jf-item-3 {
    align-items: flex-end !important;
    text-align: right !important;
  }
  .journey-facts .jf-item span {
    font-size: 12px !important;
    letter-spacing: 1px !important;
    text-transform: uppercase !important;
    color: #ddb77e;
    margin: 0 !important;
    line-height: 1.3 !important;
    white-space: nowrap !important;
    display: block !important;
  }
  .journey-facts .jf-item strong {
    font-size: 16px !important;
    color: #ffffff;
    font-weight: 400 !important;
    line-height: 1.4 !important;
    white-space: nowrap !important;
    margin: 0 !important;
    display: block !important;
  }
  @media (max-width: 768px) {
    .journey-facts .jf-container {
      width: 90% !important;
      grid-template-columns: 1fr !important;
      gap: 20px !important;
    }
    .journey-facts .jf-item-1,
    .journey-facts .jf-item-2,
    .journey-facts .jf-item-3 {
      align-items: flex-start !important;
      text-align: left !important;
    }
    .journey-facts .jf-item span,
    .journey-facts .jf-item strong {
      white-space: normal !important;
    }
  }
`}</style>
        </div>
        <div className="cv-content-sections" style={getStyleObj(articlesTheme?.section)}>
          <div className="hc-container" style={getStyleObj(articlesTheme?.container)}>
            <article id="origines" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.origines?.eyebrow || "ONAM"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.origines?.title || "Le nom, les origines et les récits."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc1}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc2}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="quand" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.quand?.eyebrow || "ONAM"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.quand?.title || "Quand la fête a-t-elle lieu ?"}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.quand?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="traditions" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.traditions?.eyebrow || "ONAM"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.traditions?.title || "Ce que l'on peut voir et comprendre."}</h2>
              <figure className="hc-figure" style={getStyleObj(articlesTheme?.figure)}>
                <img
                  src={articles.traditions?.image || "/festival-onam-960.webp"}
                  alt={articles.traditions?.imageAlt || "Pookkalam, composition florale réalisée pour Onam"}
                  style={getStyleObj(articlesTheme?.image)}
                />
                <figcaption style={getStyleObj(articlesTheme?.caption)}>
                  {articles.traditions?.captionText || "Pookkalam, composition florale réalisée pour Onam."}{' '}
                  <a href={articles.traditions?.authorLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.authorName || "Ymchaitu"}</a> ·{' '}
                  <a href={articles.traditions?.licenseLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.licenseName || "CC BY-SA 3.0"}</a> · {articles.traditions?.captionNote || "WebP, sans recadrage."}
                </figcaption>
              </figure>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.traditions?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="importance" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.importance?.eyebrow || "ONAM"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.importance?.title || "Pourquoi cette fête compte."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.importance?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="saveurs" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.saveurs?.eyebrow || "ONAM"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.saveurs?.title || "Les saveurs et les moments de partage."}</h2>
              <figure className="hc-figure" style={getStyleObj(articlesTheme?.figure)}>
                <img
                  src={articles.saveurs?.image || "/meal-inde-du-sud-960.webp"}
                  alt={articles.saveurs?.imageAlt || "Sadya végétarienne du Kerala, servie sur feuille de bananier"}
                  style={getStyleObj(articlesTheme?.image)}
                />
                <figcaption style={getStyleObj(articlesTheme?.caption)}>
                  {articles.saveurs?.captionText || "Sadya végétarienne du Kerala, servie sur feuille de bananier. Photographie de la tradition culinaire."}{' '}
                  <a href={articles.saveurs?.authorLink || "#"} target="_blank" rel="noopener noreferrer">{articles.saveurs?.authorName || "Joelgeorge181"}</a> ·{' '}
                  <a href={articles.saveurs?.licenseLink || "#"} target="_blank" rel="noopener noreferrer">{articles.saveurs?.licenseName || "CC BY-SA 4.0"}</a> · {articles.saveurs?.captionNote || "WebP."}
                </figcaption>
              </figure>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.saveurs?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="le-deroulement" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.deroulement?.eyebrow || "ONAM"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.deroulement?.title || "Mahabali, le retour d'un roi et l'accueil"}</h2>
              
              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub1_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub1_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub2_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub2_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub3_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub3_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="les-lieux" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.lieux?.eyebrow || "ONAM"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.lieux?.title || "Le Kerala à travers ses gestes de fête"}</h2>
              
              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub1_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub1_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub2_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="reperes-pratiques" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.reperes?.eyebrow || "ONAM"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.reperes?.title || "Vivre Onam sans courir d'un événement à l'autre"}</h2>
              
              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub1_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub1_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub2_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="votre-visite" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.visite?.eyebrow || "ONAM"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.visite?.title || "Vivre la fête à votre rythme."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.visite?.desc1}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.visite?.desc2}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="sources-officielles" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.sources?.eyebrow || "POUR ALLER PLUS LOIN"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.sources?.title || "Sources officielles et informations utiles."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.sources?.desc}</p>
              
              <ul className="hc-sources-list" style={getStyleObj(articlesTheme?.linksList)}>
                <li><a href={articles.sources?.link1_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link1_label || "Kerala Tourism · légende de Mahabali"}</a></li>
                <li><a href={articles.sources?.link2_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link2_label || "Kerala Tourism · calendrier de Thiruvonam"}</a></li>
                <li><a href={articles.sources?.link3_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link3_label || "Kerala Tourism · découvrir l'Onasadya"}</a></li>
              </ul>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />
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
              font-size: 13px;
              color: #767676;
              margin-top: 12px;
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
            <h2 className="vs-heading">{articles.split?.title || "Un voyage, pas seulement un événement."}</h2>
            <div className="vs-content">
              <p>{articles.split?.desc1}</p>
              <p>{articles.split?.desc2}</p>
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
        
        <section className="section">
          <a className="text-link" href="/inspirations#juillet">
            Retrouver les inspirations de la saison
          </a>
        </section>

        <section className="festival-context" id="lecture-3">
          <div>
            <p className="eyebrow">{articles.context?.eyebrow || "LE REGARD INDEORA"}</p>
            <h2>{articles.context?.title || "Le Kerala à travers ses gestes."}</h2>
            <p>{articles.context?.desc || "Les compositions florales, les repas et les manifestations culturelles apportent plusieurs regards sur Onam. Une étape peut se relier à Kochi ou aux backwaters."}</p>
          </div>
          <aside>
            <p className="eyebrow">{articles.context?.aside_eyebrow || "POUR BIEN LE VIVRE"}</p>
            <p>{articles.context?.aside_desc || "Le programme dépend de la localité et des dates retenues. Les rencontres et repas particuliers ne sont inclus que lorsqu’ils sont confirmés avec les prestataires."}</p>
            <a className="text-link" href={articles.context?.aside_link_url || "/creer-mon-voyage?envie=onam"}>
              {articles.context?.aside_link_text || "Imaginer mon voyage autour de cette fête"}
            </a>
          </aside>
        </section>

        <section className="page-cta section" style={getStyleObj(ctaTheme?.section)}>
          <p className="eyebrow" style={getStyleObj(ctaTheme?.eyebrow)}>{cta.eyebrow}</p>
          <h2 style={getStyleObj(ctaTheme?.title)}>{cta.title}</h2>
          <p style={getStyleObj(ctaTheme?.desc)}>{cta.desc}</p>
          <a className="button gold" href={cta.buttonLink || "/creer-mon-voyage?envie=Onam,%20le%20Kerala%20en%20partage"} style={getStyleObj(ctaTheme?.button)}>
            {cta.buttonText || "Créons votre voyage"}
          </a>
        </section>

        <section className="why-indeora section" aria-label="Pourquoi voyager avec Indeora" style={getStyleObj(whyTheme?.section)}>
          <div className="why-heading" style={getStyleObj(whyTheme?.heading)}>
            <div>
              <p className="eyebrow" style={getStyleObj(whyTheme?.eyebrow)}>{why.eyebrow}</p>
              <h2 style={getStyleObj(whyTheme?.title)}>
                {why.title_start} <em style={getStyleObj(whyTheme?.titleEm)}>{why.title_em}</em>
              </h2>
            </div>
            <a className="text-link" href={why.linkUrl || "/a-propos"} style={getStyleObj(whyTheme?.link)}>
              {why.linkText || "Rencontrer notre équipe →"}
            </a>
          </div>
          <div className="why-grid" style={getStyleObj(whyTheme?.grid)}>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className="why-illustration why-illustration-1" aria-hidden="true" style={getStyleObj(whyTheme?.illustration)}></span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box1_title}</h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>{why.box1_desc}</p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className="why-illustration why-illustration-2" aria-hidden="true" style={getStyleObj(whyTheme?.illustration)}></span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box2_title}</h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>{why.box2_desc}</p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className="why-illustration why-illustration-3" aria-hidden="true" style={getStyleObj(whyTheme?.illustration)}></span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box3_title}</h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>{why.box3_desc}</p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className="why-illustration why-illustration-4" aria-hidden="true" style={getStyleObj(whyTheme?.illustration)}></span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box4_title}</h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>{why.box4_desc}</p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}