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

  const hero = pageSettings['page_pushkar_hero'] || {
    breadcrumbHome: "Accueil",
    breadcrumbDestinations: "Inspirations",
    breadcrumbText: "Pushkar, le Rajasthan se rassemble — voyage autour des festivals en Inde",
    image: "/indeora-history-original-opt-1200.webp",
    imageAlt: "Un chamelier au bord de l’eau au coucher du soleil, photographie du site Indeora",
    eyebrow: "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    title: "Pushkar, le Rajasthan se rassemble",
    desc: "La foire et le pèlerinage de Pushkar réunissent plusieurs facettes du Rajasthan. Le voyage demande de distinguer les manifestations et les temps religieux."
  };

  const heroTheme = pageSettings['page_pushkar_theme_hero'] || null;

  const postage = pageSettings['page_pushkar_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = pageSettings['page_pushkar_theme_postage'] || null;

  const guideIntroTheme = pageSettings['page_pushkar_theme_guide_intro'] || null;

  const guideIntro = pageSettings['page_pushkar_guide_intro'] || {
    eyebrow: "COMPRENDRE AVANT DE PARTIR",
    title: "La foire de Pushkar : les repères essentiels",
    desc: "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    fact1_label: "Période habituelle",
    fact1_value: "Octobre–novembre",
    fact2_label: "Où voyager",
    fact2_value: "Pushkar, Rajasthan",
    fact3_label: "À prévoir",
    fact3_value: "Dates à confirmer pour votre année"
  };

  const navLinks = pageSettings['page_pushkar_nav'] || [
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

  const navTheme = pageSettings['page_pushkar_theme_nav'] || null;

  const cta = pageSettings['page_pushkar_cta'] || {
    eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
    title: "Et si nous en parlions ?",
    desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    buttonText: "Créons votre voyage",
    buttonLink: "/creer-mon-voyage?envie=Pushkar,%20une%20Inde%20de%20lumi%C3%A8re"
  };

  const why = pageSettings['page_pushkar_why'] || {
    eyebrow: "L’ATTENTION INDEORA",
    title_start: "Pourquoi voyager ",
    title_em: "avec Indeora ?",
    linkText: "Rencontrer notre équipe →",
    linkUrl: "/a-propos",
    box1_title: "Experts locaux",
    box1_desc: "Nos spécialistes du voyage connaissent l'Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
    box2_title: "Voyages sur mesure",
    box2_desc: "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
    box3_title: "Guides privés",
    box3_desc: "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
    box4_title: "Assistance voyage 24h/24 et 7j/7",
    box4_desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
  };

  const ctaTheme = pageSettings['page_pushkar_theme_cta'] || null;
  const whyTheme = pageSettings['page_pushkar_theme_why'] || null;

  const articles = pageSettings['page_pushkar_articles'] || {
  "origines": {
    "eyebrow": "LA FOIRE DE PUSHKAR",
    "title": "Le nom, les origines et les récits.",
    "desc1": "Deepavali vient du sanskrit et désigne une « rangée de lampes ». Le mot Pushkar en est la forme la plus courante dans le nord de l'Inde. La fête est connue comme celle des lumières, mais son calendrier, ses récits et ses formes rituelles changent d'un État à l'autre. Le nom renvoie donc à une diversité de pratiques, et pas à une fête uniforme.",
    "desc2": "Dans une grande partie du Nord, Pushkar est associée au retour du roi Rama à Ayodhya après quatorze années d'exil et sa victoire sur Ravana. Les habitants auraient illuminé la ville de petites lampes à huile pour guider ses pas. D'autres traditions mettent au premier plan la déesse Lakshmi, la victoire de Krishna sur le démon Narakasura ou des événements majeurs du jaïnisme et du sikhisme."
  },
  "quand": {
    "eyebrow": "LA FOIRE DE PUSHKAR",
    "title": "Quand la fête a-t-elle lieu ?",
    "desc": "La date change chaque année selon les calendriers lunaires indiens ; elle tombe généralement entre la mi-octobre et la mi-novembre. Les célébrations s'étendent sur plusieurs jours, dont Dhanteras, Naraka Chaturdashi, la soirée principale de Pushkar, Govardhan Puja et Bhai Dooj. Chaque journée possède ses propres coutumes, et toutes les familles ne les suivent pas de la même manière."
  },
  "traditions": {
    "eyebrow": "LA FOIRE DE PUSHKAR",
    "title": "Ce que l'on peut voir et comprendre.",
    "image": "/festival-pushkar-960.webp",
    "imageAlt": "Lampes diya allumées pour Pushkar.",
    "captionText": "Lampes diya allumées pour Pushkar.",
    "authorName": "PilotChicago",
    "authorLink": "#",
    "licenseName": "CC BY-SA 4.0",
    "licenseLink": "#",
    "captionNote": "WebP, sans recadrage.",
    "desc": "Les diyas, lampes en terre cuite, les rangolis et les décorations accompagnent les préparatifs. Les marchés s'animent et des familles rendent hommage à Lakshmi. Les rues illuminées sont visibles publiquement ; une cérémonie dans une maison exige une invitation. Les feux d'artifice dépendent des usages et des règles locales : ils ne doivent pas être promis comme une prestation systématique."
  },
  "importance": {
    "eyebrow": "LA FOIRE DE PUSHKAR",
    "title": "Pourquoi cette fête compte.",
    "desc": "La fête relie l'espoir de prospérité à la gratitude et aux retrouvailles. Observer un potier préparer des lampes ou expliquer un rangoli permet de découvrir le travail derrière la lumière. Une fête intime peut être aussi forte qu'une grande illumination. Le voyage gagne à respecter le temps des familles, qui reçoivent leurs proches avant de recevoir des visiteurs."
  },
  "saveurs": {
    "eyebrow": "LA FOIRE DE PUSHKAR",
    "title": "Les saveurs et les moments de partage.",
    "desc": "Les mithais, douceurs offertes et échangées, occupent une place importante. Les recettes dépendent de la région et de la maison. Une dégustation choisie peut présenter quelques textures et ingrédients sans chercher à tout goûter. Signalez les allergies aux fruits à coque et aux produits laitiers ; un cadeau gourmand se choisit aussi selon les habitudes de la famille qui le reçoit."
  },
  "deroulement": {
    "eyebrow": "LA FOIRE DE PUSHKAR",
    "title": "Une lumière, plusieurs récits",
    "sub1_title": "Le sens de Deepavali",
    "sub1_desc": "Deepavali évoque une rangée de lampes. Les diyas, petites lampes souvent en terre cuite, donnent à la fête son image la plus connue. La lumière n'est pas seulement une décoration : elle accompagne des gestes religieux et familiaux. Le nettoyage des maisons, les achats et les préparatifs comptent également. Pour comprendre la fête, il est utile de voir ce qui précède la soirée illuminée.",
    "sub2_title": "Rama, Lakshmi et d'autres traditions",
    "sub2_desc": "Dans une tradition importante du Nord, Pushkar rappelle le retour de Rama à Ayodhya après son exil et la victoire sur Ravana. La vénération de Lakshmi, associée à la prospérité, tient aussi une place majeure. D'autres régions mettent en avant d'autres récits. Les traditions jaïnes et sikhes donnent à cette période des significations propres ; il serait inexact de raconter une seule histoire valable pour tous.",
    "sub3_title": "Une saison de fête, pas seulement une nuit",
    "sub3_desc": "Dhanteras, Naraka Chaturdashi, la soirée principale, Govardhan Puja et Bhai Dooj font partie de séquences suivies dans plusieurs régions. Leurs dates, leur ordre vécu et leur importance peuvent varier. La journée principale ne résume donc pas l'ensemble. Vérifiez le calendrier de votre lieu de séjour et les manifestations auxquelles il est possible d'assister, sans annoncer tous les rites dans un seul programme."
  },
  "lieux": {
    "eyebrow": "LA FOIRE DE PUSHKAR",
    "title": "Ce que l'on découvre dans la vie locale",
    "sub1_title": "Marchés et artisans",
    "sub1_desc": "Les marchés de lampes, les tissus et les étals de douceurs montrent une autre face de la fête. Une rencontre avec un potier permet de comprendre l'objet avant de le voir allumé. Les rangoli, dessins réalisés au sol selon les usages locaux, accueillent et embellissent les entrées. Observez sans marcher dessus ; demandez l'accord avant d'entrer dans une maison pour photographier les préparatifs.",
    "sub2_title": "La soirée dans une famille",
    "sub2_desc": "Une invitation préparée peut permettre de partager un repas et de recevoir une explication des gestes, si les hôtes le souhaitent. Il n'est pas nécessaire de participer à un rite pour être accueilli. Demandez ce qui convient pour la tenue et les petits présents ; les coutumes de table et les attentes varient. La rencontre doit laisser les hôtes vivre leur fête, sans imposer une succession de photographies."
  },
  "reperes": {
    "eyebrow": "LA FOIRE DE PUSHKAR",
    "title": "Choisir une expérience confortable",
    "sub1_title": "Jaipur, une ville ou un village",
    "sub1_desc": "Des rues commerçantes illuminées offrent un cadre différent d'une soirée dans un quartier résidentiel. La meilleure option dépend de votre intérêt : lumière urbaine, artisanat, partage familial ou recueillement. N'annoncez pas un accès à une cérémonie privée sans invitation confirmée. Une sortie courte au bon moment peut être complétée par une journée plus calme et des visites de la ville.",
    "sub2_title": "Bruit, fumée et déplacements",
    "sub2_desc": "Les pétards et la qualité de l'air peuvent gêner certaines personnes, et les règles locales évoluent. Prévoyez une possibilité de rentrer facilement et une soirée calme si vous êtes sensible au bruit ou à la fumée. Gardez de l'espace entre vous et les lampes, et ne laissez pas un enfant manipuler un feu. Les transports, commerces et monuments peuvent adopter des horaires particuliers pendant la fête."
  },
  "visite": {
    "eyebrow": "LA FOIRE DE PUSHKAR",
    "title": "Vivre la fête à votre rythme.",
    "desc1": "À Jaipur, les marchés éclairés peuvent accompagner un séjour au Rajasthan ; Ayodhya ou Amritsar proposent d'autres lectures de la période. Choisissez un lieu et vérifiez les dates des manifestations officielles. Pour une expérience dans une maison, préparez l'invitation, les attentes et la durée avec vos hôtes. Une visite d'illuminations ne donne pas automatiquement accès à une puja familiale.",
    "desc2": "Réservez les hébergements et transports à l'avance, en conservant de la souplesse pour les commerces fermés et les horaires modifiés. Préférez une promenade accompagnée à une soirée trop chargée. Bruit, fumée et affluence peuvent varier : choisissez votre cadre selon votre confort. Une soirée calme autour des lampes reste une façon complète de découvrir la fête."
  },
  "sources": {
    "eyebrow": "POUR ALLER PLUS LOIN",
    "title": "Sources officielles et informations utiles.",
    "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
    "link1_label": "Incredible India · traditions de Pushkar",
    "link1_url": "#",
    "link2_label": "Rajasthan Tourism · manifestations et repères",
    "link2_url": "#"
  },
  "split": {
    "title": "Un voyage, pas seulement un événement.",
    "desc1": "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
    "desc2": "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
  },
  "context": {
    "eyebrow": "LE REGARD INDEORA",
    "title": "L’art de la lumière partagée.",
    "desc": "Les diyas et les réunions familiales donnent à Pushkar sa tonalité chaleureuse. Nous préparons les étapes pour vous laisser profiter des atmosphères sans subir les affluences.",
    "aside_eyebrow": "POUR BIEN LE VIVRE",
    "aside_desc": "Les invitations dans les maisons et les visites d’ateliers sont confirmées avec nos correspondants. Nous ne promettons pas d’accès sans accord préalable.",
    "aside_link_text": "Imaginer mon voyage autour de cette fête",
    "aside_link_url": "/creer-mon-voyage?envie=pushkar"
  }
};

  const articlesTheme = pageSettings['page_pushkar_theme_articles'] || null;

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
            <span>
              {hero.breadcrumbText || 'Pushkar, le Rajasthan se rassemble — voyage autour des festivals en Inde'}
            </span>
          </nav>

          <img
            src={hero.image || '/indeora-history-original-opt-1200.webp'}
            alt={hero.imageAlt || "Pushkar, le Rajasthan se rassemble"}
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
                {guideIntro.fact1_value || "Octobre–novembre"}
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
                {guideIntro.fact2_value || "Pushkar, Rajasthan"}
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
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.origines?.eyebrow || "LA FOIRE DE PUSHKAR"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.origines?.title || "Le nom, les origines et les récits."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc1}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc2}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="quand" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.quand?.eyebrow || "LA FOIRE DE PUSHKAR"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.quand?.title || "Quand la fête a-t-elle lieu ?"}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.quand?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="traditions" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.traditions?.eyebrow || "LA FOIRE DE PUSHKAR"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.traditions?.title || "Ce que l'on peut voir et comprendre."}</h2>
              <figure className="hc-figure" style={getStyleObj(articlesTheme?.figure)}>
                <img
                  src={articles.traditions?.image || "/festival-pushkar-960.webp"}
                  alt={articles.traditions?.imageAlt || "Lampes diya allumées pour Pushkar."}
                  style={getStyleObj(articlesTheme?.image)}
                />
                <figcaption style={getStyleObj(articlesTheme?.caption)}>
                  {articles.traditions?.captionText || "Lampes diya allumées pour Pushkar."}{' '}
                  <a href={articles.traditions?.authorLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.authorName || "PilotChicago"}</a> ·{' '}
                  <a href={articles.traditions?.licenseLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.licenseName || "CC BY-SA 4.0"}</a> · {articles.traditions?.captionNote || "WebP, sans recadrage."}
                </figcaption>
              </figure>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.traditions?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="importance" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.importance?.eyebrow || "LA FOIRE DE PUSHKAR"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.importance?.title || "Pourquoi cette fête compte."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.importance?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="saveurs" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.saveurs?.eyebrow || "LA FOIRE DE PUSHKAR"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.saveurs?.title || "Les saveurs et les moments de partage."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.saveurs?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="le-deroulement" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.deroulement?.eyebrow || "LA FOIRE DE PUSHKAR"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.deroulement?.title || "Une lumière, plusieurs récits"}</h2>
              
              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub1_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub1_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub2_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub2_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub3_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub3_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="les-lieux" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.lieux?.eyebrow || "LA FOIRE DE PUSHKAR"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.lieux?.title || "Ce que l'on découvre dans la vie locale"}</h2>
              
              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub1_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub1_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub2_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="reperes-pratiques" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.reperes?.eyebrow || "LA FOIRE DE PUSHKAR"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.reperes?.title || "Choisir une expérience confortable"}</h2>
              
              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub1_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub1_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub2_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="votre-visite" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.visite?.eyebrow || "LA FOIRE DE PUSHKAR"}</p>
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
                <li><a href={articles.sources?.link1_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link1_label || "Incredible India · traditions de Pushkar"}</a></li>
                <li><a href={articles.sources?.link2_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link2_label || "Rajasthan Tourism · manifestations et repères"}</a></li>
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
          <a className="text-link" href="/inspirations#octobre">
            Retrouver les inspirations de la saison
          </a>
        </section>

        <section className="festival-context" id="lecture-3">
          <div>
            <p className="eyebrow">{articles.context?.eyebrow || "LE REGARD INDEORA"}</p>
            <h2>{articles.context?.title || "L’art de la lumière partagée."}</h2>
            <p>{articles.context?.desc || "Les diyas et les réunions familiales donnent à Pushkar sa tonalité chaleureuse. Nous préparons les étapes pour vous laisser profiter des atmosphères sans subir les affluences."}</p>
          </div>
          <aside>
            <p className="eyebrow">{articles.context?.aside_eyebrow || "POUR BIEN LE VIVRE"}</p>
            <p>{articles.context?.aside_desc || "Les invitations dans les maisons et les visites d’ateliers sont confirmées avec nos correspondants. Nous ne promettons pas d’accès sans accord préalable."}</p>
            <a className="text-link" href={articles.context?.aside_link_url || "/creer-mon-voyage?envie=pushkar"}>
              {articles.context?.aside_link_text || "Imaginer mon voyage autour de cette fête"}
            </a>
          </aside>
        </section>

        <section className="page-cta section" style={getStyleObj(ctaTheme?.section)}>
          <p className="eyebrow" style={getStyleObj(ctaTheme?.eyebrow)}>{cta.eyebrow}</p>
          <h2 style={getStyleObj(ctaTheme?.title)}>{cta.title}</h2>
          <p style={getStyleObj(ctaTheme?.desc)}>{cta.desc}</p>
          <a className="button gold" href={cta.buttonLink || "/creer-mon-voyage?envie=Pushkar,%20une%20Inde%20de%20lumi%C3%A8re"} style={getStyleObj(ctaTheme?.button)}>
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