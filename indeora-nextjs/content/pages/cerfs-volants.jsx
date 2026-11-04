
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

  const hero = pageSettings['page_cerfs_volants_hero'] || {
    breadcrumbHome: "Accueil",
    breadcrumbDestinations: "Inspirations",
    breadcrumbText: "Ahmedabad, le ciel en fête — voyage autour des festivals en Inde",
    image: "/artisan-reference-opt-946.webp",
    imageAlt: "Travail d’impression textile, illustration des couleurs et savoir-faire indiens",
    eyebrow: "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    title: "Ahmedabad, le ciel en fête",
    desc: "Les cerfs-volants transforment le ciel d’Ahmedabad autour d’Uttarayan. Le regard se porte vers les toits, les ateliers et les gestes de ceux qui préparent la fête."
  };

  const heroTheme = pageSettings['page_cerfs_volants_theme_hero'] || null;

  const postage = pageSettings['page_cerfs_volants_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = pageSettings['page_cerfs_volants_theme_postage'] || null;

  const guideIntro = pageSettings['page_cerfs_volants_guide_intro'] || {
    eyebrow: "COMPRENDRE AVANT DE PARTIR",
    title: "Uttarayan : les repères essentiels",
    desc: "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    fact1_label: "PÉRIODE HABITUELLE",
    fact1_value: "Janvier",
    fact2_label: "OÙ VOYAGER",
    fact2_value: "Gujarat",
    fact3_label: "À PRÉVOIR",
    fact3_value: "Dates à confirmer pour votre année"
  };

  const guideIntroTheme = pageSettings['page_cerfs_volants_theme_guide_intro'] || null;

  const navLinks = pageSettings['page_cerfs_volants_nav'] || [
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

  const navTheme = pageSettings['page_cerfs_volants_theme_nav'] || null;

  const cta = pageSettings['page_cerfs_volants_cta'] || {
    eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
    title: "Et si nous en parlions ?",
    desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    buttonText: "Créons votre voyage",
    buttonLink: "/creer-mon-voyage?envie=Ahmedabad,%20le%20ciel%20en%20f%C3%AAte"
  };

  const why = pageSettings['page_cerfs_volants_why'] || {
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

  const ctaTheme = pageSettings['page_cerfs_volants_theme_cta'] || null;
  const whyTheme = pageSettings['page_cerfs_volants_theme_why'] || null;

  const articles = pageSettings['page_cerfs_volants_articles'] || {
    origines: {
      eyebrow: "UTTARAYAN",
      title: "Le nom, les origines et les récits.",
      desc1: "Uttarayan renvoie au mouvement apparent du Soleil vers le nord dans la tradition du calendrier indien. Au Gujarat, la fête est liée à Makar Sankranti, le passage du Soleil dans le signe de Makara. Ce repère saisonnier accompagne le temps des récoltes et le retour de journées plus lumineuses. Il ne faut pas le confondre avec la date astronomique actuelle du solstice d'hiver.",
      desc2: "La coutume des cerfs-volants transforme cette transition en une fête collective. L'International Kite Festival d'Ahmedabad, organisé depuis 1989, est un événement contemporain qui donne une dimension internationale à la tradition. Les jeux sur les toits, la fête familiale d'Uttarayan et le programme officiel du festival sont liés, mais ne constituent pas un seul et même événement."
    },
    quand: {
      eyebrow: "UTTARAYAN",
      title: "Quand la fête a-t-elle lieu ?",
      desc: "Uttarayan se célèbre habituellement autour du 14 janvier ; les festivités peuvent se prolonger le lendemain. Contrairement aux fêtes de pleine lune, ce repère solaire varie peu dans le calendrier civil. Le festival international dispose toutefois de dates et de sites propres, annoncés chaque année par Gujarat Tourism. Vérifiez cette programmation avant d'organiser un déplacement."
    },
    traditions: {
      eyebrow: "UTTARAYAN",
      title: "Ce que l'on peut voir et comprendre.",
      image: "/festival-uttarayan-960.webp",
      imageAlt: "Cerfs-volants au festival international de 2012, sur les rives de la Sabarmati à Ahmedabad.",
      captionText: "Cerfs-volants au festival international de 2012, sur les rives de la Sabarmati à Ahmedabad.",
      authorName: "wedstories.studio",
      authorLink: "#",
      licenseName: "CC BY-SA 2.0",
      licenseLink: "#",
      captionNote: "WebP, sans recadrage.",
      desc: "On peut découvrir des ateliers de fabrication, des marchés de papier et de bobines, puis des cerfs-volants traditionnels ou de grandes créations internationales. Sur les toits, des groupes cherchent à maintenir leurs cerfs-volants en vol et, dans certains jeux, à couper le fil adverse. Le festival officiel présente aussi des démonstrations et des stands. La visite d'une terrasse privée exige une invitation et un accès sûr."
    },
    importance: {
      eyebrow: "UTTARAYAN",
      title: "Pourquoi cette fête compte.",
      desc: "La fête donne à voir la relation entre espace urbain, artisanat et vie familiale. Les toits deviennent des lieux de rencontre ; la préparation est parfois aussi intéressante que le jour principal. Comprendre comment le papier est équilibré, comment le vent est lu et comment un geste s'apprend rend l'expérience plus riche qu'une simple photographie du ciel."
    },
    saveurs: {
      eyebrow: "UTTARAYAN",
      title: "Les saveurs et les moments de partage.",
      desc: "L'undhiyu, mélange de légumes de saison, et les jalebis sont souvent associés à Uttarayan au Gujarat. Une pause gourmande aide à découvrir les habitudes hivernales de la région. Les repas sur les terrasses appartiennent à la vie des familles : on peut les partager si l'on est invité, sans traiter une maison comme une attraction publique."
    },
    deroulement: {
      eyebrow: "UTTARAYAN",
      title: "Du calendrier solaire au ciel des villes",
      sub1_title: "Uttarayan et Makar Sankranti",
      sub1_desc: "Uttarayan renvoie au mouvement du soleil vers le nord dans la tradition indienne. La célébration gujaratie est liée à Makar Sankranti, repère du calendrier solaire autour du 14 janvier. Elle appartient à une famille de fêtes saisonnières : ailleurs, Pongal ou d'autres célébrations des récoltes ont des rites et des cuisines différents. Le même moment de l'année n'implique donc pas une fête identique dans tous les États.",
      sub2_title: "Une fête populaire et un événement organisé",
      sub2_desc: "Les cerfs-volants des habitants et l'International Kite Festival constituent deux expériences distinctes. Les premiers animent les terrasses et les quartiers ; le second réunit des créations et des participants dans un cadre programmé. Le calendrier officiel peut couvrir plusieurs jours et plusieurs lieux. Vérifiez le programme de l'édition choisie plutôt que de supposer que tout se déroule le 14 janvier.",
      sub3_title: "Avant le décollage",
      sub3_desc: "Le voyage peut commencer par les marchés de cerfs-volants : couleurs du papier, baguettes légères, bobines et choix des modèles. S'arrêter devant un atelier donne du sens aux formes vues ensuite dans le ciel. Il ne s'agit pas seulement d'un objet décoratif : son équilibre et sa légèreté déterminent sa façon de voler. Demandez avant de photographier un artisan ou d'entrer dans son espace de travail."
    },
    lieux: {
      eyebrow: "UTTARAYAN",
      title: "Comment vivre la journée à Ahmedabad",
      sub1_title: "Choisir son point de vue",
      sub1_desc: "Un espace officiel permet de regarder les grands modèles sans monter sur un toit. Une terrasse privée donne un aperçu plus intime, mais nécessite une invitation, un accès sûr et des rebords protégés. Elle ne doit jamais être considérée comme ouverte au public. Avec des enfants ou une mobilité réduite, privilégiez un lieu accessible et vérifiez la possibilité de s'asseoir et de sortir facilement.",
      sub2_title: "Garder du temps pour la vieille ville",
      sub2_desc: "Associer la fête à une promenade dans les quartiers anciens aide à comprendre Ahmedabad au-delà de l'événement. Les maisons, les ruelles et les activités quotidiennes restent le cadre réel de la célébration. Préparez une balade courte avec un guide local, puis une pause à l'écart du bruit. La lumière, le vent et l'affluence influencent ce que l'on peut observer."
    },
    reperes: {
      eyebrow: "UTTARAYAN",
      title: "Saveurs et gestes à connaître",
      sub1_title: "Un repas d'hiver",
      sub1_desc: "L'undhiyu, préparation gujaratie de légumes d'hiver, et les jalebi figurent parmi les saveurs associées à cette période. Les douceurs au sésame et au jaggery rappellent également les fêtes de janvier. Plutôt que de chercher un menu prétendument unique, demandez à votre hôte ce qu'il prépare habituellement et pourquoi : les habitudes familiales font partie de l'intérêt de la visite.",
      sub2_title: "Peut-on essayer de faire voler un cerf-volant ?",
      sub2_desc: "Oui, dans un espace adapté et avec du matériel sûr. Évitez les fils métalliques ou coupants : ils peuvent blesser les personnes et les oiseaux. Ne courez pas après un cerf-volant tombé dans la circulation et ne vous approchez pas du bord d'un toit pour récupérer un fil. Le plaisir de participer ne dépend pas d'une compétition ; apprendre un geste avec un habitant suffit souvent."
    },
    visite: {
      eyebrow: "UTTARAYAN",
      title: "Vivre la fête à votre rythme.",
      desc1: "À Ahmedabad, combinez une visite de marché ou d'atelier avec un temps d'observation au site officiel. Réservez une autre demi-journée pour la vieille ville, afin de ne pas réduire votre séjour à l'événement. Un cadre public aménagé convient mieux qu'un toit non protégé pour les enfants ou les personnes peu à l'aise avec la hauteur.",
      desc2: "Évitez les fils métalliques et les fils synthétiques abrasifs, dangereux pour les personnes et les oiseaux. Ne ramassez pas un fil près d'une route ou d'un câble électrique. L'accès à une zone de vol ou à une terrasse n'est pas garanti par la présence au festival : choisissez un point de vue autorisé, demandez avant de photographier les familles et conservez du temps pour les déplacements."
    },
    sources: {
      eyebrow: "POUR ALLER PLUS LOIN",
      title: "Sources officielles et informations utiles.",
      desc: "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
      link1_label: "Gujarat Tourism · International Kite Festival",
      link1_url: "#",
      link2_label: "Site officiel · programme du festival",
      link2_url: "#"
    },
    split: {
      title: "Un voyage, pas seulement un événement.",
      desc1: "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
      desc2: "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
    },
    context: {
      eyebrow: "LE REGARD INDEORA",
      title: "Regarder aussi les coulisses.",
      desc: "Les ateliers et les marchés racontent autant la fête que le ciel d’Ahmedabad. Une promenade dans les quartiers anciens permet de comprendre cette préparation.",
      aside_eyebrow: "POUR BIEN LE VIVRE",
      aside_desc: "Une découverte depuis une terrasse ou une rencontre dans un atelier se confirme avec les personnes concernées. Nous ne présentons pas les espaces privés comme des accès acquis.",
      aside_link_text: "Imaginer mon voyage autour de cette fête",
      aside_link_url: "/creer-mon-voyage?envie=cerfs-volants"
    }
  };

  const articlesTheme = pageSettings['page_cerfs_volants_theme_articles'] || null;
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
              {hero.breadcrumbText || 'Ahmedabad, le ciel en fête — voyage autour des festivals en Inde'}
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
                {guideIntro.fact1_value || "Janvier"}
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
                {guideIntro.fact2_value || "Gujarat"}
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
          <a className="text-link" href="/inspirations#janvier">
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
              href={articles.context?.aside_link_url || "/creer-mon-voyage?envie=cerfs-volants"}
            >
              {articles.context?.aside_link_text || "Imaginer mon voyage autour de cette fête"}
            </a>
          </aside>
        </section>

        <section className="page-cta section" style={getStyleObj(ctaTheme?.section)}>
          <p className="eyebrow" style={getStyleObj(ctaTheme?.eyebrow)}>{cta.eyebrow}</p>
          <h2 style={getStyleObj(ctaTheme?.title)}>{cta.title}</h2>
          <p style={getStyleObj(ctaTheme?.desc)}>{cta.desc}</p>
          <a className="button gold" href={cta.buttonLink || "/creer-mon-voyage?envie=Ahmedabad,%20le%20ciel%20en%20f%C3%AAte"} style={getStyleObj(ctaTheme?.button)}>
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
