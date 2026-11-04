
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

  const hero = pageSettings['page_baisakhi_hero'] || {
  "breadcrumbHome": "Accueil",
  "breadcrumbDestinations": "Inspirations",
  "breadcrumbText": "Baisakhi, le Punjab en fête — voyage autour des festivals en Inde",
  "image": "/artisan-reference-opt-946.webp",
  "imageAlt": "Artisan imprimant un tissu, illustration des savoir-faire indiens",
  "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
  "title": "Baisakhi, le Punjab en fête",
  "desc": "Une fête liée aux récoltes et à l’histoire sikhe, qui invite à découvrir le Punjab et Amritsar avec un regard attentif."
};

  const heroTheme = pageSettings['page_baisakhi_theme_hero'] || null;

  const postage = pageSettings['page_baisakhi_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = pageSettings['page_baisakhi_theme_postage'] || null;

  const guideIntroTheme = pageSettings['page_baisakhi_theme_guide_intro'] || null;

  const guideIntro = pageSettings['page_baisakhi_guide_intro'] || {
  "eyebrow": "COMPRENDRE AVANT DE PARTIR",
  "title": "Baisakhi / Vaisakhi : les repères essentiels",
  "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
  "fact1_label": "PÉRIODE HABITUELLE",
  "fact1_value": "Avril",
  "fact2_label": "OÙ VOYAGER",
  "fact2_value": "Punjab",
  "fact3_label": "À PRÉVOIR",
  "fact3_value": "Dates à confirmer pour votre année"
};

  const navLinks = pageSettings['page_baisakhi_nav'] || [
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

  const navTheme = pageSettings['page_baisakhi_theme_nav'] || null;

  const cta = pageSettings['page_baisakhi_cta'] || {
  "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
  "title": "Et si nous en parlions ?",
  "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
  "buttonText": "Créons votre voyage",
  "buttonLink": "/creer-mon-voyage?envie=Baisakhi,%20le%20Punjab%20en%20f%C3%AAte"
};

  const why = pageSettings['page_baisakhi_why'] || {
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

  const ctaTheme = pageSettings['page_baisakhi_theme_cta'] || null;
  const whyTheme = pageSettings['page_baisakhi_theme_why'] || null;

  const articles = pageSettings['page_baisakhi_articles'] || {
  "origines": {
    "eyebrow": "BAISAKHI / VAISAKHI",
    "title": "Le nom, les origines et les récits.",
    "desc1": "Baisakhi, également écrit Vaisakhi, porte le nom du mois de Vaisakh. La fête accompagne la récolte du blé au Punjab et possède une importance majeure dans l'histoire sikhe. Ces deux dimensions, agricole et religieuse, se croisent sans se confondre : les rassemblements ruraux et les cérémonies d'un gurdwara ne se visitent pas de la même manière.",
    "desc2": "À Vaisakhi en 1699, Guru Gobind Singh fonde le Khalsa à Anandpur Sahib. Les Panj Pyare, les « cinq bien-aimés », occupent une place centrale dans le récit de cette institution. Le Khalsa affirme un engagement spirituel et communautaire, associé au service et à la défense de ceux qui subissent l'injustice. Cet événement historique donne à la fête une portée particulière pour les Sikhs."
  },
  "quand": {
    "eyebrow": "BAISAKHI / VAISAKHI",
    "title": "Quand la fête a-t-elle lieu ?",
    "desc": "Vaisakhi se célèbre autour du 13 ou du 14 avril. Les foires, processions et rencontres peuvent s'étendre sur plusieurs jours. Anandpur Sahib, Amritsar et Talwandi Sabo ont chacun leurs usages et leur programme. La date d'une procession locale doit être confirmée séparément de la date principale de la fête."
  },
  "traditions": {
    "eyebrow": "BAISAKHI / VAISAKHI",
    "title": "Ce que l'on peut voir et comprendre.",
    "image": "/festival-baisakhi-960.webp",
    "imageAlt": "Danse gidha au Punjab",
    "captionText": "Danse gidha au Punjab, tradition associée aux célébrations de Baisakhi.",
    "authorName": "Dinesh Kumar bharadwaj",
    "authorLink": "#",
    "licenseName": "CC BY-SA 4.0",
    "licenseLink": "#",
    "captionNote": "WebP, sans recadrage.",
    "desc": "Dans les gurdwaras, les visiteurs peuvent entendre le kirtan, chant dévotionnel, et découvrir le langar, repas communautaire. Des Nagar Kirtan, processions accompagnées de chants, peuvent parcourir les rues. Les foires du Punjab présentent aussi des danses comme le bhangra ou le giddha, des marchés et des rencontres rurales. Les activités culturelles varient selon le lieu et ne remplacent pas la signification des cérémonies."
  },
  "importance": {
    "eyebrow": "BAISAKHI / VAISAKHI",
    "title": "Pourquoi cette fête compte.",
    "desc": "La fête relie la gratitude pour la récolte à la mémoire d'une communauté. L'égalité, l'entraide et le seva, service désintéressé, se comprennent notamment à travers les cuisines collectives. Pour un voyageur, observer comment un repas est préparé et servi peut être aussi éclairant qu'une grande procession. Le lieu de culte reste avant tout un espace de pratique."
  },
  "saveurs": {
    "eyebrow": "BAISAKHI / VAISAKHI",
    "title": "Les saveurs et les moments de partage.",
    "desc": "Le langar est un repas végétarien partagé, pas une prestation touristique. On y participe dans le respect des consignes, avec simplicité et sans gaspillage. Une découverte culinaire du Punjab peut se poursuivre ailleurs avec des pains, des légumineuses et des préparations locales. Les recettes et les menus changent : aucune spécialité ne doit être promise pour tous les gurdwaras."
  },
  "deroulement": {
    "eyebrow": "BAISAKHI / VAISAKHI",
    "title": "Deux histoires se rencontrent au Punjab",
    "sub1_title": "Le temps des récoltes",
    "sub1_desc": "Baisakhi, également écrit Vaisakhi, est lié au mois de Vaisakh et au cycle agricole du Punjab. Pour les familles rurales, les récoltes donnent à la fête une dimension de travail accompli et de partage. Cette signification saisonnière existe à côté de l'importance religieuse : on ne comprend pas la journée si l'on regarde seulement les spectacles ou seulement les cérémonies.",
    "sub2_title": "1699 : la formation du Khalsa",
    "sub2_desc": "À Anandpur Sahib, Guru Gobind Singh institua le Khalsa lors de Baisakhi en 1699. La tradition raconte l'appel aux cinq volontaires devenus les Panj Pyare, les « cinq bien-aimés », puis leur initiation. Ce moment est central dans la mémoire sikhe. Il exprime un engagement spirituel et moral, dont l'égalité et le service sont des valeurs essentielles.",
    "sub3_title": "Un lieu de foi vivant",
    "sub3_desc": "Un gurdwara est un lieu de rassemblement et de prière où la lecture et le chant des textes sacrés occupent une place importante. Le visiteur peut écouter sans comprendre chaque mot ; quelques explications sur le déroulement rendent la présence plus attentive. Une cérémonie ne se visite pas comme une salle de musée : on laisse la priorité aux pratiquants et l'on respecte les consignes du lieu."
  },
  "lieux": {
    "eyebrow": "BAISAKHI / VAISAKHI",
    "title": "Amritsar, Anandpur Sahib et le Punjab rural",
    "sub1_title": "Amritsar et le Harmandir Sahib",
    "sub1_desc": "Le Temple d'Or est le nom courant du Harmandir Sahib. Le lieu reste actif tout au long de l'année ; Baisakhi y apporte une affluence particulière. Prévoyez du temps pour l'attente, les espaces de circulation et une observation calme. La découverte peut être complétée par l'histoire de la ville, sans essayer de réunir toutes les visites le jour de la fête.",
    "sub2_title": "Anandpur Sahib et les villages",
    "sub2_desc": "Anandpur Sahib a une place spécifique dans le récit du Khalsa. Il ne faut pas confondre Baisakhi avec Hola Mohalla, autre célébration sikhe dont le calendrier et les activités diffèrent. Dans les campagnes, une rencontre préparée permet d'aborder les récoltes et les habitudes de table. Les danses ou foires locales ne sont pas garanties partout ; demandez le programme exact."
  },
  "reperes": {
    "eyebrow": "BAISAKHI / VAISAKHI",
    "title": "Partager sans transformer le rite en spectacle",
    "sub1_title": "Le langar et la seva",
    "sub1_desc": "Le langar est le repas communautaire servi dans les gurdwaras. La seva désigne le service accompli pour les autres. S'asseoir pour un repas, lorsque l'accueil et les conditions le permettent, aide à saisir la dimension concrète de l'égalité. Suivez les indications des bénévoles et ne photographiez pas les convives sans leur accord. Il ne s'agit pas d'un restaurant touristique.",
    "sub2_title": "Comment s'habiller ?",
    "sub2_desc": "Couvrez la tête, retirez vos chaussures et suivez les règles de propreté à l'entrée. Choisissez des vêtements qui permettent de vous asseoir confortablement et restent respectueux du lieu. Le tabac et l'alcool n'y ont pas leur place. Un accompagnateur peut expliquer les gestes avant l'arrivée pour que la visite reste simple, sans interrompre les prières par des questions répétées."
  },
  "visite": {
    "eyebrow": "BAISAKHI / VAISAKHI",
    "title": "Vivre la fête à votre rythme.",
    "desc1": "Pour une première découverte, choisissez un lieu principal et demandez à un guide d'expliquer les usages avant d'entrer. Amritsar peut être une étape d'un circuit dans le Punjab ; Anandpur Sahib convient à un parcours davantage centré sur l'histoire du Khalsa. Les trajets entre ces lieux exigent de vraies étapes : on ne les assemble pas comme des visites voisines.",
    "desc2": "Couvrez votre tête, retirez vos chaussures et suivez les règles d'hygiène et de photographie indiquées. Évitez d'interrompre les fidèles ou le service du repas. Prévoyez du temps, de l'eau et une possibilité de pause en dehors des foules ; ne construisez pas une journée uniquement autour de l'arrivée supposée d'une procession dont le parcours peut évoluer."
  },
  "sources": {
    "eyebrow": "POUR ALLER PLUS LOIN",
    "title": "Sources officielles et informations utiles.",
    "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
    "link1_label": "Incredible India · Vaisakhi Mela au Punjab",
    "link1_url": "#",
    "link2_label": "SGPC · Guru Gobind Singh et la formation du Khalsa",
    "link2_url": "#"
  },
  "split": {
    "title": "Un voyage, pas seulement un événement.",
    "desc1": "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
    "desc2": "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
  },
  "context": {
    "eyebrow": "LE REGARD INDEORA",
    "title": "Découvrir un Punjab vivant.",
    "desc": "La visite ne se limite pas à un rassemblement. La ville d’Amritsar, ses quartiers et les traditions sikhes donnent du contexte à la fête.",
    "aside_eyebrow": "POUR BIEN LE VIVRE",
    "aside_desc": "Pour les lieux de pratique, nous préparons les visites dans le respect des usages. La tenue, les accès et les conditions de photographie sont abordés avec l’accompagnateur.",
    "aside_link_text": "Imaginer mon voyage autour de cette fête",
    "aside_link_url": "/creer-mon-voyage?envie=baisakhi"
  }
};

  const articlesTheme = pageSettings['page_baisakhi_theme_articles'] || null;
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
              {hero.breadcrumbText || 'Baisakhi, le Punjab en fête — voyage autour des festivals en Inde'}
            </span>
          </nav>

          <img
            src={hero.image || '/artisan-reference-opt-946.webp'}
            alt={hero.imageAlt || "Travail d’impression textile, illustration des couleurs et savoir-faire indiens"}
            width={946}
            height={570}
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

          <figcaption className="page-hero-caption" style={getStyleObj(heroTheme?.caption)}>
            ILLUSTRATION · COULEURS ET TRADITIONS
          </figcaption>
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
              style={navTheme?.nav ? {
                ...(navTheme.nav.backgroundColor ? { backgroundColor: navTheme.nav.backgroundColor } : {}),
                ...(navTheme.nav.margin ? { margin: navTheme.nav.margin } : {}),
                ...(navTheme.nav.padding ? { padding: navTheme.nav.padding } : {}),
                ...(navTheme.nav.border ? { border: navTheme.nav.border } : {}),
                ...(navTheme.nav.borderRadius ? { borderRadius: navTheme.nav.borderRadius } : {}),
                ...(navTheme.nav.width ? { width: navTheme.nav.width } : {}),
                ...(navTheme.nav.gap ? { gap: navTheme.nav.gap } : {})
              } : undefined}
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
                  style={navTheme?.link ? {
                    ...(navTheme.link.color ? { color: navTheme.link.color } : {}),
                    ...(navTheme.link.backgroundColor ? { backgroundColor: navTheme.link.backgroundColor } : {}),
                    ...(navTheme.link.fontSize ? { fontSize: navTheme.link.fontSize } : {}),
                    ...(navTheme.link.fontWeight ? { fontWeight: navTheme.link.fontWeight } : {}),
                    ...(navTheme.link.fontFamily ? { fontFamily: navTheme.link.fontFamily } : {}),
                    ...(navTheme.link.padding ? { padding: navTheme.link.padding } : {}),
                    ...(navTheme.link.border ? { border: navTheme.link.border } : {}),
                    ...(navTheme.link.borderRadius ? { borderRadius: navTheme.link.borderRadius } : {}),
                    ...(navTheme.link.letterSpacing ? { letterSpacing: navTheme.link.letterSpacing } : {}),
                    ...(navTheme.link.textTransform ? { textTransform: navTheme.link.textTransform } : {}),
                    ...(navTheme.link.lineHeight ? { lineHeight: navTheme.link.lineHeight } : {}),
                    ...(navTheme.link.margin ? { margin: navTheme.link.margin } : {})
                  } : undefined}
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
                {guideIntro.fact1_value || "Avril"}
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
                {guideIntro.fact2_value || "Punjab"}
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
    gap: 0 !important;
  }

  .journey-facts .jf-item {
    display: flex !important;
    flex-direction: column !important;
    min-width: 0 !important;
    gap: 16px;
    border: none !important;
    padding: 0 !important;
  }

  .journey-facts .jf-item span {
    color: #ddb77e;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 1px;
    line-height: 1.3;
    text-transform: uppercase;
    white-space: nowrap;
    display: block !important;
  }

  .journey-facts .jf-item strong {
    color: #ffffff;
    font-family: 'DM Sans', sans-serif;
    font-size: 16px;
    font-weight: 400;
    line-height: 1.4;
    white-space: nowrap;
    margin-top: 0 !important;
    display: block !important;
  }

  @media (max-width: 700px) {
    .journey-facts .jf-container {
      grid-template-columns: 1fr !important;
      gap: 24px !important;
    }

    .journey-facts .jf-item {
      gap: 8px !important;
    }

    .journey-facts .jf-item strong {
      white-space: normal !important;
    }
  }
`}</style>
        </div>
        <section className="cv-content-sections" style={getStyleObj(articlesTheme?.section)}>
          <div className="hc-container" style={getStyleObj(articlesTheme?.container)}>
            <article id="origines" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.origines?.eyebrow || "BAISAKHI / VAISAKHI"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.origines?.title || "Le nom, les origines et les récits."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc1}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc2}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="quand" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.quand?.eyebrow || "BAISAKHI / VAISAKHI"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.quand?.title || "Quand la fête a-t-elle lieu ?"}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.quand?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="traditions" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.traditions?.eyebrow || "BAISAKHI / VAISAKHI"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.traditions?.title || "Ce que l'on peut voir et comprendre."}</h2>
              <figure className="hc-figure" style={getStyleObj(articlesTheme?.figure)}>
                <img
                  src={articles.traditions?.image || "/festival-baisakhi-960.webp"}
                  alt={articles.traditions?.imageAlt || "Danse gidha au Punjab"}
                  style={getStyleObj(articlesTheme?.image)}
                />
                <figcaption style={getStyleObj(articlesTheme?.caption)}>
                  {articles.traditions?.captionText || "Danse gidha au Punjab, tradition associée aux célébrations de Baisakhi."}<br />
                  <a href={articles.traditions?.authorLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.authorName || "Dinesh Kumar bharadwaj"}</a> · <a href={articles.traditions?.licenseLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.licenseName || "CC BY-SA 4.0"}</a> · {articles.traditions?.captionNote || "WebP, sans recadrage."}
                </figcaption>
              </figure>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.traditions?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="importance" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.importance?.eyebrow || "BAISAKHI / VAISAKHI"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.importance?.title || "Pourquoi cette fête compte."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.importance?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="saveurs" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.saveurs?.eyebrow || "BAISAKHI / VAISAKHI"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.saveurs?.title || "Les saveurs et les moments de partage."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.saveurs?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="le-deroulement" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.deroulement?.eyebrow || "BAISAKHI / VAISAKHI"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.deroulement?.title || "Deux histoires se rencontrent au Punjab"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub2_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub3_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub3_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="les-lieux" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.lieux?.eyebrow || "BAISAKHI / VAISAKHI"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.lieux?.title || "Amritsar, Anandpur Sahib et le Punjab rural"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="reperes-pratiques" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.reperes?.eyebrow || "BAISAKHI / VAISAKHI"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.reperes?.title || "Partager sans transformer le rite en spectacle"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="votre-visite" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.visite?.eyebrow || "BAISAKHI / VAISAKHI"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.visite?.title || "Vivre la fête à votre rythme."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.visite?.desc1}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.visite?.desc2}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="sources-officielles" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.sources?.eyebrow || "POUR ALLER PLUS LOIN"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.sources?.title || "Sources officielles et informations utiles."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.sources?.desc}</p>
              <ul className="hc-links" style={getStyleObj(articlesTheme?.linksList)}>
                <li><a href={articles.sources?.link1_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link1_label || "Incredible India · Vaisakhi Mela au Punjab"}</a></li>
                <li><a href={articles.sources?.link2_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link2_label || "SGPC · Guru Gobind Singh et la formation du Khalsa"}</a></li>
              </ul>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="lecture-2" className="hc-article split-article" style={getStyleObj(articlesTheme?.article)}>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.split?.title || "Un voyage, pas seulement un événement."}</h2>
              <div className="split-text">
                <p style={getStyleObj(articlesTheme?.desc)}>{articles.split?.desc1}</p>
                <p style={getStyleObj(articlesTheme?.desc)}>{articles.split?.desc2}</p>
              </div>
            </article>
            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />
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
          <a className="text-link" href="/inspirations#avril">
            Retrouver les inspirations de la saison
          </a>
        </section>

        <section className="festival-context" id="lecture-3">
          <div>
            <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.context?.eyebrow || "LE REGARD INDEORA"}</p>

            <h2 style={getStyleObj(articlesTheme?.title)}>{articles.context?.title || "Découvrir un Punjab vivant."}</h2>

            <p style={getStyleObj(articlesTheme?.desc)}>
              {articles.context?.desc || "La visite ne se limite pas à un rassemblement. La ville d’Amritsar, ses quartiers et les traditions sikhes donnent du contexte à la fête."}
            </p>
          </div>

          <aside>
            <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.context?.aside_eyebrow || "POUR BIEN LE VIVRE"}</p>

            <p style={getStyleObj(articlesTheme?.desc)}>
              {articles.context?.aside_desc || "Pour les lieux de pratique, nous préparons les visites dans le respect des usages. La tenue, les accès et les conditions de photographie sont abordés avec l’accompagnateur."}
            </p>

            <a
              className="text-link"
              href={articles.context?.aside_link_url || "/creer-mon-voyage?envie=baisakhi"}
              style={getStyleObj(articlesTheme?.link)}
            >
              {articles.context?.aside_link_text || "Imaginer mon voyage autour de cette fête"}
            </a>
          </aside>
        </section>

        <section className="page-cta section" style={getStyleObj(ctaTheme?.section)}>
          <p className="eyebrow" style={getStyleObj(ctaTheme?.eyebrow)}>{cta.eyebrow}</p>
          <h2 style={getStyleObj(ctaTheme?.title)}>{cta.title}</h2>
          <p style={getStyleObj(ctaTheme?.desc)}>{cta.desc}</p>
          <a className="button gold" href={cta.buttonLink || "/creer-mon-voyage?envie=Baisakhi,%20le%20Punjab%20en%20f%C3%AAte"} style={getStyleObj(ctaTheme?.button)}>
            {cta.buttonText || "Créons votre voyage"}
          </a>
        </section>

        <section
          className="why-indeora section"
          aria-label="Pourquoi voyager avec Indeora"
          style={getStyleObj(whyTheme?.section)}
        >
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
