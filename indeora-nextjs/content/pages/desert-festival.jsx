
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

  const hero = pageSettings['page_desert_festival_hero'] || {
  "breadcrumbHome": "Accueil",
  "breadcrumbDestinations": "Inspirations",
  "breadcrumbText": "Le désert se met à chanter — voyage autour des festivals en Inde",
  "image": "/jaipur-opt-1600.webp",
  "imageAlt": "Architecture du Rajasthan, illustration de la région",
  "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
  "title": "Le désert se met à chanter",
  "desc": "La culture du désert se raconte à travers ses musiques, ses costumes et ses rassemblements. Une occasion de découvrir le Rajasthan sous un autre angle."
};

  const heroTheme = pageSettings['page_desert_festival_theme_hero'] || null;

  const postage = pageSettings['page_desert_festival_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = pageSettings['page_desert_festival_theme_postage'] || null;
  const guideIntroTheme = pageSettings['page_desert_festival_theme_guide_intro'] || null;

  const guideIntro = pageSettings['page_desert_festival_guide_intro'] || {
  "eyebrow": "COMPRENDRE AVANT DE PARTIR",
  "title": "Le festival du désert : les repères essentiels",
  "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
  "fact1_label": "PÉRIODE HABITUELLE",
  "fact1_value": "Hiver",
  "fact2_label": "OÙ VOYAGER",
  "fact2_value": "Jaisalmer & Rajasthan",
  "fact3_label": "À PRÉVOIR",
  "fact3_value": "Dates à confirmer pour votre année"
};

  const navLinks = pageSettings['page_desert_festival_nav'] || [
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

  const navTheme = pageSettings['page_desert_festival_theme_nav'] || null;

  const cta = pageSettings['page_desert_festival_cta'] || {
  "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
  "title": "Et si nous en parlions ?",
  "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
  "buttonText": "Créons votre voyage",
  "buttonLink": "/creer-mon-voyage?envie=Le%20d%C3%A9sert%20se%20met%20%C3%A0%20chanter"
};

  const why = pageSettings['page_desert_festival_why'] || {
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

  const ctaTheme = pageSettings['page_desert_festival_theme_cta'] || null;
  const whyTheme = pageSettings['page_desert_festival_theme_why'] || null;

  const articles = pageSettings['page_desert_festival_articles'] || {
  "origines": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Le nom, les origines et les récits.",
    "desc1": "Le Festival du désert, aussi appelé Maru Mahotsav, célèbre les arts et les cultures du Thar. Maru désigne le désert et mahotsav une grande fête. C'est un rendez-vous culturel organisé par Rajasthan Tourism, avec des artistes et des traditions régionales. Il n'est pas nécessaire de lui attribuer une légende religieuse fondatrice : son rôle est de mettre en valeur un patrimoine vivant.",
    "desc2": "Les chants, les instruments, les costumes et les danses présentés viennent de pratiques transmises dans les communautés du désert. Le festival leur offre une scène publique. Il faut distinguer cette programmation d'une cérémonie de village ou d'une rencontre avec des musiciens chez eux : le spectacle rassemble plusieurs expressions du Rajasthan, sans résumer toute la vie du Thar."
  },
  "quand": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Quand la fête a-t-elle lieu ?",
    "desc": "Le rendez-vous se tient en hiver, généralement en janvier ou février, autour de la pleine lune de Magh selon la tradition du calendrier de l'événement. La durée est habituellement de trois jours. Les dates, les lieux et les horaires doivent être vérifiés dans le programme de l'édition choisie : les activités en ville et celles des dunes ne se déroulent pas nécessairement le même jour."
  },
  "traditions": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Ce que l'on peut voir et comprendre.",
    "image": "/festival-jaisalmer-960.webp",
    "imageAlt": "Festival du désert aux dunes de Sam, près de Jaisalmer, le 9 février 2009.",
    "captionText": "Festival du désert aux dunes de Sam, près de Jaisalmer, le 9 février 2009.",
    "authorName": "Yogesh Mankar",
    "authorLink": "#",
    "licenseName": "Domaine public",
    "licenseLink": "#",
    "captionNote": "WebP, sans recadrage.",
    "desc": "La programmation peut réunir processions, musiques populaires, danses, concours de turbans ou de moustaches, ainsi que des activités autour des dromadaires. Certains spectacles ont lieu dans le cadre de Jaisalmer, d'autres près de Sam. Tous les numéros ne sont pas proposés à chaque édition. Un guide peut expliquer les instruments, les costumes et l'origine des interprètes au lieu de laisser les spectacles sans contexte."
  },
  "importance": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Pourquoi cette fête compte.",
    "desc": "Ce rendez-vous aide à percevoir le désert comme une région habitée, avec des métiers, des mémoires et des savoir-faire. Pour les artistes, il constitue une occasion de présenter leur travail à un public plus large. Pour le voyageur, sa valeur tient à la qualité de l'écoute et de la rencontre : le Thar possède une culture qui dépasse largement l'image des dunes."
  },
  "saveurs": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Les saveurs et les moments de partage.",
    "desc": "Le séjour permet de découvrir les cuisines du Rajasthan occidental, avec des préparations adaptées à un milieu sec. Une dégustation locale peut compléter la visite, mais aucun plat unique ne définit le programme du festival. Demandez les ingrédients, le niveau d'épices et les options végétariennes ; privilégiez un repas préparé à votre rythme plutôt qu'une succession de stands."
  },
  "deroulement": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Le désert comme scène culturelle",
    "sub1_title": "Une manifestation culturelle, pas un rite ancien unique",
    "sub1_desc": "Le Festival du désert de Jaisalmer présente des traditions régionales dans un événement organisé. Son programme rassemble des artistes et des animations ; il ne faut pas confondre l'âge de ces pratiques avec celui du festival. Le mot « désert » renvoie ici au Thar, à ses paysages et aux communautés qui y vivent, plutôt qu'à un espace vide ou inhabité.",
    "sub2_title": "Écouter avant de photographier",
    "sub2_desc": "Les chants, les instruments et les styles de jeu expriment des histoires locales. Un concert devient plus intéressant quand on connaît le nom des artistes et celui des instruments. Demandez au guide de présenter les interprètes, quand ces informations sont disponibles, et d'expliquer les paroles ou le contexte. Les traditions musicales ne se résument pas à un accompagnement sonore pour une soirée sur les dunes.",
    "sub3_title": "Des costumes aux savoir-faire",
    "sub3_desc": "Turbans, textiles, bijoux et broderies témoignent de gestes et de codes régionaux. Les démonstrations publiques n'expliquent pas toute la vie quotidienne : les personnes présentes ne portent pas nécessairement une tenue de fête tous les jours. Une visite chez un artisan, indépendante du programme, permet de comprendre les matières, le temps de fabrication et les usages des objets."
  },
  "lieux": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Composer une visite à Jaisalmer",
    "sub1_title": "Le programme en ville",
    "sub1_desc": "Consultez les lieux, horaires et conditions d'accès de l'édition choisie. Les représentations et les animations peuvent être réparties entre plusieurs espaces. Évitez de multiplier les transferts pour voir chaque numéro : un programme bien choisi avec du temps pour écouter vaut mieux qu'une suite de passages rapides. L'affluence peut changer les temps de trajet et la disponibilité des hébergements.",
    "sub2_title": "Le fort, les havelis et les environs",
    "sub2_desc": "Gardez une demi-journée pour lire la ville : architecture de grès, maisons de marchands et rues habitées racontent une autre histoire du désert. Une sortie dans les environs peut compléter la visite, sans promettre le silence absolu sur les sites très fréquentés. Demandez quels villages, quelles dunes et quels temps de route sont prévus, et si la sortie correspond réellement à votre rythme."
  },
  "reperes": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Le voyage derrière les images",
    "sub1_title": "Chameaux et vie pastorale",
    "sub1_desc": "Le chameau a joué un rôle important dans les déplacements et les économies du désert. Les concours ou défilés éventuels montrent une facette festive de cette relation. Ils ne sont pas une obligation pour le visiteur. Avant une activité avec un animal, observez les conditions de soin et choisissez librement de rester spectateur ; le programme culturel offre d'autres façons de découvrir la région.",
    "sub2_title": "Qu'emporter pour une soirée ?",
    "sub2_desc": "Même après une journée ensoleillée, les soirées d'hiver peuvent être fraîches. Prévoyez une couche chaude, de l'eau et des chaussures fermées pour les sols irréguliers. Le sable et le vent demandent aussi de protéger le matériel. Pour les personnes sensibles au bruit ou à la foule, choisissez une représentation plus courte et organisez un point de retour précis avec le chauffeur."
  },
  "visite": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Vivre la fête à votre rythme.",
    "desc1": "Prévoyez du temps pour la ville de Jaisalmer et pour les déplacements vers les dunes. Une matinée culturelle, une pause et un spectacle en fin de journée forment un parcours plus lisible qu'une course entre tous les événements. Les places, accès et éventuels billets dépendent du programme annoncé. Une soirée musicale privée ne doit pas être présentée comme faisant automatiquement partie du festival.",
    "desc2": "Les soirées d'hiver peuvent être fraîches : emportez une couche chaude et protégez le matériel de la poussière. Demandez l'autorisation pour les portraits, rémunérez correctement une rencontre organisée et choisissez des activités qui respectent les animaux. Le lendemain, une promenade guidée dans la ville aide à relier ce que vous avez vu sur scène à l'histoire des lieux."
  },
  "sources": {
    "eyebrow": "POUR ALLER PLUS LOIN",
    "title": "Sources officielles et informations utiles.",
    "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
    "link1_label": "Rajasthan Tourism · Festival du désert et autres fêtes",
    "link1_url": "#",
    "link2_label": "Festival du désert · site officiel de Jaisalmer",
    "link2_url": "#",
    "link3_label": "Rajasthan Tourism · découvrir Jaisalmer",
    "link3_url": "#"
  },
  "split": {
    "title": "Un voyage, pas seulement un événement.",
    "desc1": "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
    "desc2": "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
  },
  "context": {
    "eyebrow": "LE REGARD INDEORA",
    "title": "Le désert, au-delà de l'événement.",
    "desc": "La rencontre peut se prolonger dans les villages et les paysages autour de Jaisalmer. Nous gardons du temps pour la ville et ses patrimoines.",
    "aside_eyebrow": "POUR BIEN LE VIVRE",
    "aside_desc": "Le programme officiel, la fréquentation et les disponibilités guident les réservations. Le type de nuit dans le désert, les sanitaires et les transports doivent être clairement précisés.",
    "aside_link_text": "Imaginer mon voyage autour de cette fête",
    "aside_link_url": "/creer-mon-voyage?envie=desert-festival"
  }
};

  const articlesTheme = pageSettings['page_desert_festival_theme_articles'] || null;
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
              {hero.breadcrumbText || 'Le désert se met à chanter — voyage autour des festivals en Inde'}
            </span>
          </nav>

          <img
            src={hero.image || '/jaipur-opt-1600.webp'}
            alt={hero.imageAlt || "Architecture du Rajasthan, illustration de la région"}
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

          <figcaption className="page-hero-caption">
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

        <div
          className="journey-facts"
          style={guideIntroTheme?.factsContainer ? {
            ...(guideIntroTheme.factsContainer.backgroundColor ? { backgroundColor: guideIntroTheme.factsContainer.backgroundColor } : {}),
            ...(guideIntroTheme.factsContainer.margin ? { margin: guideIntroTheme.factsContainer.margin } : {}),
            ...(guideIntroTheme.factsContainer.padding ? { padding: guideIntroTheme.factsContainer.padding } : {}),
            ...(guideIntroTheme.factsContainer.border ? { border: guideIntroTheme.factsContainer.border } : {}),
            ...(guideIntroTheme.factsContainer.borderRadius ? { borderRadius: guideIntroTheme.factsContainer.borderRadius } : {}),
            ...(guideIntroTheme.factsContainer.width ? { width: guideIntroTheme.factsContainer.width } : {}),
            ...(guideIntroTheme.factsContainer.gap ? { gap: guideIntroTheme.factsContainer.gap } : {})
          } : undefined}
        >
          <div className="jf-container">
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
                {guideIntro.fact1_value || "Hiver"}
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
                {guideIntro.fact2_value || "Jaisalmer & Rajasthan"}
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
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.origines?.eyebrow || "LE FESTIVAL DU DÉSERT DE JAISALMER"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.origines?.title || "Le nom, les origines et les récits."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc1}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc2}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="quand" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.quand?.eyebrow || "LE FESTIVAL DU DÉSERT DE JAISALMER"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.quand?.title || "Quand la fête a-t-elle lieu ?"}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.quand?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="traditions" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.traditions?.eyebrow || "LE FESTIVAL DU DÉSERT DE JAISALMER"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.traditions?.title || "Ce que l'on peut voir et comprendre."}</h2>
              <figure className="hc-figure" style={getStyleObj(articlesTheme?.figure)}>
                <img
                  src={articles.traditions?.image || "/festival-jaisalmer-960.webp"}
                  alt={articles.traditions?.imageAlt || "Festival du désert aux dunes de Sam, près de Jaisalmer, le 9 février 2009."}
                  style={getStyleObj(articlesTheme?.image)}
                />
                <figcaption style={getStyleObj(articlesTheme?.caption)}>
                  {articles.traditions?.captionText || "Festival du désert aux dunes de Sam, près de Jaisalmer, le 9 février 2009."}<br />
                  <a href={articles.traditions?.authorLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.authorName || "Yogesh Mankar"}</a> · <a href={articles.traditions?.licenseLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.licenseName || "Domaine public"}</a> · {articles.traditions?.captionNote || "WebP, sans recadrage."}
                </figcaption>
              </figure>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.traditions?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="importance" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.importance?.eyebrow || "LE FESTIVAL DU DÉSERT DE JAISALMER"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.importance?.title || "Pourquoi cette fête compte."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.importance?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="saveurs" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.saveurs?.eyebrow || "LE FESTIVAL DU DÉSERT DE JAISALMER"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.saveurs?.title || "Les saveurs et les moments de partage."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.saveurs?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="le-deroulement" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.deroulement?.eyebrow || "LE FESTIVAL DU DÉSERT DE JAISALMER"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.deroulement?.title || "Le désert comme scène culturelle"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub2_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub3_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub3_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="les-lieux" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.lieux?.eyebrow || "LE FESTIVAL DU DÉSERT DE JAISALMER"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.lieux?.title || "Composer une visite à Jaisalmer"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="reperes-pratiques" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.reperes?.eyebrow || "LE FESTIVAL DU DÉSERT DE JAISALMER"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.reperes?.title || "Le voyage derrière les images"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="votre-visite" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.visite?.eyebrow || "LE FESTIVAL DU DÉSERT DE JAISALMER"}</p>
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
                {articles.sources?.link1_label && (
                  <li><a href={articles.sources?.link1_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources.link1_label}</a></li>
                )}
                {articles.sources?.link2_label && (
                  <li><a href={articles.sources?.link2_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources.link2_label}</a></li>
                )}
                {articles.sources?.link3_label && (
                  <li><a href={articles.sources?.link3_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources.link3_label}</a></li>
                )}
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
          <a className="text-link" href="/inspirations#janvier">
            Retrouver les inspirations de la saison
          </a>
        </section>

        <section className="festival-context" id="lecture-3">
          <div>
            <p className="eyebrow">{articles.context?.eyebrow || "LE REGARD INDEORA"}</p>

            <h2>{articles.context?.title || "Le désert, au-delà de l'événement."}</h2>

            <p>
              {articles.context?.desc || "La rencontre peut se prolonger dans les villages et les paysages autour de Jaisalmer. Nous gardons du temps pour la ville et ses patrimoines."}
            </p>
          </div>

          <aside>
            <p className="eyebrow">{articles.context?.aside_eyebrow || "POUR BIEN LE VIVRE"}</p>

            <p>
              {articles.context?.aside_desc || "Le programme officiel, la fréquentation et les disponibilités guident les réservations. Le type de nuit dans le désert, les sanitaires et les transports doivent être clairement précisés."}
            </p>

            <a
              className="text-link"
              href={articles.context?.aside_link_url || "/creer-mon-voyage?envie=desert-festival"}
            >
              {articles.context?.aside_link_text || "Imaginer mon voyage autour de cette fête"}
            </a>
          </aside>
        </section>

        <section className="page-cta section" style={getStyleObj(ctaTheme?.section)}>
          <p className="eyebrow" style={getStyleObj(ctaTheme?.eyebrow)}>{cta.eyebrow}</p>
          <h2 style={getStyleObj(ctaTheme?.title)}>{cta.title}</h2>
          <p style={getStyleObj(ctaTheme?.desc)}>{cta.desc}</p>
          <a className="button gold" href={cta.buttonLink || "/creer-mon-voyage?envie=Le%20d%C3%A9sert%20se%20met%20%C3%A0%20chanter"} style={getStyleObj(ctaTheme?.button)}>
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
