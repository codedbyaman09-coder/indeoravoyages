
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

  const hero = pageSettings['page_yoga_day_hero'] || {
  "breadcrumbHome": "Accueil",
  "breadcrumbDestinations": "Inspirations",
  "breadcrumbText": "Le yoga au bord du Gange — voyage autour des festivals en Inde",
  "image": "/rishikesh-source-opt-1200.webp",
  "imageAlt": "Pratique du yoga face au Gange et au pont de Rishikesh",
  "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
  "title": "Le yoga au bord du Gange",
  "desc": "Un temps pour découvrir la pratique du yoga dans son contexte indien, au-delà d’une simple séance."
};

  const heroTheme = pageSettings['page_yoga_day_theme_hero'] || null;

  const postage = pageSettings['page_yoga_day_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = pageSettings['page_yoga_day_theme_postage'] || null;

  const guideIntroTheme = pageSettings['page_yoga_day_theme_guide_intro'] || null;

  const guideIntro = pageSettings['page_yoga_day_guide_intro'] || {
  "eyebrow": "COMPRENDRE AVANT DE PARTIR",
  "title": "La Journée internationale du yoga : les repères essentiels",
  "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
  "fact1_label": "PÉRIODE HABITUELLE",
  "fact1_value": "Juin",
  "fact2_label": "OÙ VOYAGER",
  "fact2_value": "Rishikesh",
  "fact3_label": "À PRÉVOIR",
  "fact3_value": "Dates à confirmer pour votre année"
};

  const navLinks = pageSettings['page_yoga_day_nav'] || [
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

  const navTheme = pageSettings['page_yoga_day_theme_nav'] || null;

  const cta = pageSettings['page_yoga_day_cta'] || {
  "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
  "title": "Et si nous en parlions ?",
  "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
  "buttonText": "Créons votre voyage",
  "buttonLink": "/creer-mon-voyage?envie=Le%20yoga%20au%20bord%20du%20Gange"
};

  const why = pageSettings['page_yoga_day_why'] || {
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

  const ctaTheme = pageSettings['page_yoga_day_theme_cta'] || null;
  const whyTheme = pageSettings['page_yoga_day_theme_why'] || null;

  const articles = pageSettings['page_yoga_day_articles'] || {
  "origines": {
    "eyebrow": "LA JOURNÉE INTERNATIONALE DU YOGA",
    "title": "Le nom, les origines et les récits.",
    "desc1": "Le mot yoga vient du sanskrit et évoque l'union. Il désigne des traditions indiennes de pratique et de réflexion qui ne se limitent pas aux postures. La Journée internationale du yoga est un rendez-vous contemporain de sensibilisation : elle permet de découvrir cet héritage, mais elle n'est pas une fête religieuse ancienne fondée sur une légende.",
    "desc2": "L'Assemblée générale des Nations Unies a proclamé cette journée le 11 décembre 2014, à la suite d'une proposition de l'Inde. La première édition a eu lieu en 2015. Le 21 juin, proche du solstice d'été dans l'hémisphère nord, a été retenu pour ce rendez-vous annuel. Il faut donc distinguer l'histoire très ancienne du yoga de celle, récente, de la journée internationale."
  },
  "quand": {
    "eyebrow": "LA JOURNÉE INTERNATIONALE DU YOGA",
    "title": "Quand la fête a-t-elle lieu ?",
    "desc": "La date est fixe : le 21 juin. Les villes, écoles, institutions et organisateurs annoncent leurs propres séances et rencontres. Une activité proposée à Rishikesh un autre jour peut être une pratique régulière d'ashram, sans lien avec le programme officiel. Vérifiez le niveau, les modalités d'inscription et l'accueil des visiteurs avant de réserver."
  },
  "traditions": {
    "eyebrow": "LA JOURNÉE INTERNATIONALE DU YOGA",
    "title": "Ce que l'on peut voir et comprendre.",
    "image": "/rishikesh-source-opt-1200.webp",
    "imageAlt": "Pratique du yoga face au Gange à Rishikesh",
    "captionText": "Une pratique du yoga face au Gange à Rishikesh. Vue du lieu, hors événement officiel.",
    "authorName": "Indeora",
    "authorLink": "#",
    "licenseName": "Droits réservés",
    "licenseLink": "#",
    "captionNote": "WebP, sans recadrage.",
    "desc": "Le programme peut comprendre des séances collectives, une introduction aux postures, à la respiration ou à la méditation, ainsi que des échanges. Une grande séance publique donne à voir le rassemblement ; un petit cours laisse davantage de place aux questions. Les approches diffèrent entre écoles : demandez ce qui sera enseigné, par qui et dans quelle langue."
  },
  "importance": {
    "eyebrow": "LA JOURNÉE INTERNATIONALE DU YOGA",
    "title": "Une journée récente, une tradition beaucoup plus ancienne",
    "sub1_title": "Le 21 juin et les Nations Unies",
    "sub1_desc": "La Journée internationale du yoga a été proclamée par les Nations Unies en décembre 2014 et célébrée pour la première fois le 21 juin 2015. Cette date internationale est récente ; elle n'est pas la date de naissance du yoga. Les rassemblements rendent la pratique visible, mais les traditions et les enseignements auxquels ils se réfèrent ont une histoire bien plus longue.",
    "sub2_title": "Au-delà des postures",
    "sub2_desc": "Le mot yoga est lié à une racine sanskrite souvent expliquée par les idées de joindre ou d'unir. Ses usages et ses écoles sont nombreux. Les asanas, ou postures, constituent une partie de certaines pratiques ; la respiration, l'attention et les règles de vie peuvent aussi compter. Réduire le yoga à la souplesse empêche de comprendre pourquoi il occupe une place dans la pensée et la vie indiennes.",
    "sub3_title": "Du rassemblement à la pratique personnelle",
    "sub3_desc": "Une séance collective du 21 juin permet de découvrir une ambiance et un programme public. Un cours en petit groupe donne davantage de place aux corrections et aux questions. Une retraite ou un séjour dans un ashram implique d'autres rythmes et des règles propres. Ces expériences répondent à des attentes différentes ; choisissez celle qui convient à votre disponibilité et à votre niveau."
  },
  "saveurs": {
    "eyebrow": "LA JOURNÉE INTERNATIONALE DU YOGA",
    "title": "Les saveurs et les moments de partage.",
    "desc": "Aucun repas rituel unique n'est associé à cette journée. Certains centres proposent une cuisine végétarienne dans le cadre de leurs habitudes, mais cela dépend du lieu. Avant une séance, demandez au professeur quand manger et quelles préparations conviennent à l'activité prévue. Une pause légère et du temps libre évitent d'ajouter trop de visites à la pratique."
  },
  "deroulement": {
    "eyebrow": "LA JOURNÉE INTERNATIONALE DU YOGA",
    "title": "Rishikesh : comprendre le lieu, choisir son école",
    "sub1_title": "Le Gange et les ashrams",
    "sub1_desc": "Rishikesh associe pèlerinage, enseignements et vie quotidienne au bord du Gange. La proximité du fleuve ne suffit pas à garantir la qualité d'un cours. Demandez qui enseigne, dans quelle langue, à quel niveau et avec quel nombre de participants. Un ashram est un lieu organisé autour d'une pratique et de règles ; ce n'est pas toujours un hôtel avec quelques séances optionnelles.",
    "sub2_title": "Une journée équilibrée",
    "sub2_desc": "Une séance matinale, un repas, du repos puis une découverte de la ville constituent une proposition plus réaliste que plusieurs cours intensifs entre des visites. En juin, la chaleur et les conditions météorologiques demandent de la souplesse. Prévoyez une salle adaptée et ne choisissez pas systématiquement une séance extérieure uniquement pour la photographie. Les horaires précis dépendent des organisateurs."
  },
  "lieux": {
    "eyebrow": "LA JOURNÉE INTERNATIONALE DU YOGA",
    "title": "Rishikesh : comprendre le lieu, choisir son école",
    "sub1_title": "Le Gange et les ashrams",
    "sub1_desc": "Rishikesh associe pèlerinage, enseignements et vie quotidienne au bord du Gange. La proximité du fleuve ne suffit pas à garantir la qualité d'un cours. Demandez qui enseigne, dans quelle langue, à quel niveau et avec quel nombre de participants. Un ashram est un lieu organisé autour d'une pratique et de règles ; ce n'est pas toujours un hôtel avec quelques séances optionnelles.",
    "sub2_title": "Une journée équilibrée",
    "sub2_desc": "Une séance matinale, un repas, du repos puis une découverte de la ville constituent une proposition plus réaliste que plusieurs cours intensifs entre des visites. En juin, la chaleur et les conditions météorologiques demandent de la souplesse. Prévoyez une salle adaptée et ne choisissez pas systématiquement une séance extérieure uniquement pour la photographie. Les horaires précis dépendent des organisateurs."
  },
  "reperes": {
    "eyebrow": "LA JOURNÉE INTERNATIONALE DU YOGA",
    "title": "Questions à poser avant de réserver",
    "sub1_title": "Asana, pranayama, méditation",
    "sub1_desc": "Asana désigne une posture ; pranayama, un travail sur le souffle dans les traditions concernées. Une pratique respiratoire peut être douce ou exigeante : elle ne se choisit pas à partir de son nom seul. Demandez le contenu du cours, la durée et les adaptations possibles. Les séances publiques de la journée internationale ne correspondent pas toutes à un enseignement individuel.",
    "sub2_title": "Est-ce adapté aux débutants ?",
    "sub2_desc": "Oui, si le cours est annoncé pour eux et propose des adaptations. Signalez les difficultés physiques et les limites pertinentes à l'enseignant ; ne cherchez pas à imiter une posture inconfortable. Le voyage peut inclure une première découverte sans viser une formation professionnelle. Vérifiez aussi ce qui est inclus : matériel, repas, hébergement et éventuels déplacements ne sont pas automatiquement compris dans un cours."
  },
  "visite": {
    "eyebrow": "LA JOURNÉE INTERNATIONALE DU YOGA",
    "title": "Vivre la fête à votre rythme.",
    "desc1": "À Rishikesh, choisissez une séance adaptée à votre expérience et un enseignant qui accepte d'expliquer les exercices. Un débutant n'a pas besoin d'un programme intensif. Si vous souhaitez rester plusieurs jours, vérifiez le rythme, les conditions d'hébergement et les possibilités de repos : un ashram, un hôtel et une retraite organisée ne proposent pas la même vie quotidienne.",
    "desc2": "En juin, chaleur et pluies possibles influencent les activités. Préférez un espace aéré ou abrité et gardez de l'eau à disposition. Signalez au professeur toute limitation, sans forcer un mouvement pour suivre le groupe. La participation à un événement public ne donne pas accès à tous les espaces d'un centre, et la photographie pendant un cours nécessite l'accord des participants."
  },
  "sources": {
    "eyebrow": "POUR ALLER PLUS LOIN",
    "title": "Sources officielles et informations utiles.",
    "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
    "link1_label": "Nations Unies - Journée internationale du yoga",
    "link1_url": "https://www.un.org/fr/observances/yoga-day",
    "link2_label": "Nations Unies - origine du yoga et de la journée",
    "link2_url": "https://news.un.org/fr/story/2015/06/318182-premiere-journee-internationale-du-yoga-lonu-en-appelle-ses-bienfaits"
  },
  "split": {
    "title": "Un voyage, pas seulement un événement.",
    "desc1": "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
    "desc2": "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
  },
  "context": {
    "eyebrow": "LE REGARD INDEORA",
    "title": "Donner du temps à la pratique.",
    "desc": "Une séance ponctuelle peut être une découverte ; plusieurs journées permettent d’explorer une approche avec un enseignant. Nous clarifions votre attente avant de choisir le séjour.",
    "aside_eyebrow": "POUR BIEN LE VIVRE",
    "aside_desc": "Les événements publics et les programmes privés sont distincts. Niveau, langue des cours, durée et encadrement sont précisés ; les questions de santé relèvent de professionnels qualifiés.",
    "aside_link_text": "Imaginer mon voyage autour de cette fête",
    "aside_link_url": "/creer-mon-voyage?envie=yoga-day"
  }
};

  const articlesTheme = pageSettings['page_yoga_day_theme_articles'] || null;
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
              {hero.breadcrumbText || 'Le yoga au bord du Gange — voyage autour des festivals en Inde'}
            </span>
          </nav>

          <img
            src={hero.image || '/rishikesh-source-opt-1200.webp'}
            alt={hero.imageAlt || "Pratique du yoga face au Gange et au pont de Rishikesh"}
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
                {guideIntro.fact1_value || "Juin"}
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
                {guideIntro.fact2_value || "Rishikesh"}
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
        <section className="cv-content-sections" style={getStyleObj(articlesTheme?.section)}>
          <div className="hc-container" style={getStyleObj(articlesTheme?.container)}>
            <article id="origines" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.origines?.eyebrow || "UTTARAYAN"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.origines?.title || "Le nom, les origines et les récits."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc1}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc2}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="quand" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.quand?.eyebrow || "UTTARAYAN"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.quand?.title || "Quand la fête a-t-elle lieu ?"}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.quand?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="traditions" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.traditions?.eyebrow || "UTTARAYAN"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.traditions?.title || "Ce que l'on peut voir et comprendre."}</h2>
              <figure className="hc-figure" style={getStyleObj(articlesTheme?.figure)}>
                <img
                  src={articles.traditions?.image || "/festival-uttarayan-960.webp"}
                  alt={articles.traditions?.imageAlt || "Cerfs-volants au festival international de 2012, sur les rives de la Sabarmati à Ahmedabad."}
                  style={getStyleObj(articlesTheme?.image)}
                />
                <figcaption style={getStyleObj(articlesTheme?.caption)}>
                  {articles.traditions?.captionText || "Cerfs-volants au festival international de 2012, sur les rives de la Sabarmati à Ahmedabad."}<br />
                  <a href={articles.traditions?.authorLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.authorName || "wedstories.studio"}</a> · <a href={articles.traditions?.licenseLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.licenseName || "CC BY-SA 2.0"}</a> · {articles.traditions?.captionNote || "WebP, sans recadrage."}
                </figcaption>
              </figure>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.traditions?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="importance" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.importance?.eyebrow || "UTTARAYAN"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.importance?.title || "Pourquoi cette fête compte."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.importance?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="saveurs" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.saveurs?.eyebrow || "UTTARAYAN"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.saveurs?.title || "Les saveurs et les moments de partage."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.saveurs?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="le-deroulement" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.deroulement?.eyebrow || "UTTARAYAN"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.deroulement?.title || "Du calendrier solaire au ciel des villes"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub2_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub3_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub3_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="les-lieux" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.lieux?.eyebrow || "UTTARAYAN"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.lieux?.title || "Comment vivre la journée à Ahmedabad"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="reperes-pratiques" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.reperes?.eyebrow || "UTTARAYAN"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.reperes?.title || "Saveurs et gestes à connaître"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="votre-visite" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.visite?.eyebrow || "UTTARAYAN"}</p>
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
                <li><a href={articles.sources?.link1_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link1_label || "Gujarat Tourism · International Kite Festival"}</a></li>
                <li><a href={articles.sources?.link2_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link2_label || "Site officiel · programme du festival"}</a></li>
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
            <p className="eyebrow">{articles.context?.eyebrow || "LE REGARD INDEORA"}</p>

            <h2>{articles.context?.title || "Regarder aussi les coulisses."}</h2>

            <p>
              {articles.context?.desc || "Les ateliers et les marchés racontent autant la fête que le ciel d’Ahmedabad. Une promenade dans les quartiers anciens permet de comprendre cette préparation."}
            </p>
          </div>

          <aside>
            <p className="eyebrow">{articles.context?.aside_eyebrow || "POUR BIEN LE VIVRE"}</p>

            <p>
              {articles.context?.aside_desc || "Une découverte depuis une terrasse ou une rencontre dans un atelier se confirme avec les personnes concernées. Nous ne présentons pas les espaces privés comme des accès acquis."}
            </p>

            <a
              className="text-link"
              href={articles.context?.aside_link_url || "/creer-mon-voyage?envie=yoga-day"}
            >
              {articles.context?.aside_link_text || "Imaginer mon voyage autour de cette fête"}
            </a>
          </aside>
        </section>

        <section className="page-cta section" style={getStyleObj(ctaTheme?.section)}>
          <p className="eyebrow" style={getStyleObj(ctaTheme?.eyebrow)}>{cta.eyebrow}</p>
          <h2 style={getStyleObj(ctaTheme?.title)}>{cta.title}</h2>
          <p style={getStyleObj(ctaTheme?.desc)}>{cta.desc}</p>
          <a className="button gold" href={cta.buttonLink || "/creer-mon-voyage?envie=Le%20yoga%20au%20bord%20du%20Gange"} style={getStyleObj(ctaTheme?.button)}>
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
