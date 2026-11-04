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

  const hero = pageSettings['page_durga_puja_hero'] || {
    breadcrumbHome: "Accueil",
    breadcrumbDestinations: "Inspirations",
    breadcrumbText: "Kolkata, l’énergie de Durga Puja — voyage autour des festivals en Inde",
    image: "/varanasi-opt-1600.webp",
    imageAlt: "Les ghats de Varanasi, illustration d’une étape au bord du Gange",
    eyebrow: "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    title: "Kolkata, l’énergie de Durga Puja",
    desc: "Les créations éphémères, les quartiers et la vie collective donnent à Kolkata une atmosphère particulière pendant Durga Puja."
  };

  const heroTheme = pageSettings['page_durga_puja_theme_hero'] || null;

  const postage = pageSettings['page_durga_puja_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = pageSettings['page_durga_puja_theme_postage'] || null;

  const guideIntroTheme = pageSettings['page_durga_puja_theme_guide_intro'] || null;

  const guideIntro = pageSettings['page_durga_puja_guide_intro'] || {
    eyebrow: "COMPRENDRE AVANT DE PARTIR",
    title: "Durga Puja : les repères essentiels",
    desc: "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    fact1_label: "Période habituelle",
    fact1_value: "Septembre–octobre",
    fact2_label: "Où voyager",
    fact2_value: "Bengale",
    fact3_label: "À prévoir",
    fact3_value: "Dates à confirmer pour votre année"
  };

  const navLinks = pageSettings['page_durga_puja_nav'] || [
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

  const navTheme = pageSettings['page_durga_puja_theme_nav'] || null;

  const cta = pageSettings['page_durga_puja_cta'] || {
    eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
    title: "Et si nous en parlions ?",
    desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    buttonText: "Créons votre voyage",
    buttonLink: "/creer-mon-voyage?envie=Kolkata,%20l%E2%80%99%C3%A9nergie%20de%20Durga%20Puja"
  };

  const why = pageSettings['page_durga_puja_why'] || {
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

  const ctaTheme = pageSettings['page_durga_puja_theme_cta'] || null;
  const whyTheme = pageSettings['page_durga_puja_theme_why'] || null;

  const articles = pageSettings['page_durga_puja_articles'] || {
  "origines": {
    "eyebrow": "DURGA PUJA",
    "title": "Le nom, les origines et les récits.",
    "desc1": "Puja signifie un acte de culte ou d'hommage. Durga Puja honore la déesse Durga et rappelle, dans le récit hindou, sa victoire sur Mahishasura, le démon-buffle. Au Bengale, la fête évoque aussi le retour de la déesse auprès de sa famille. Le combat symbolique et les retrouvailles donnent deux lectures complémentaires des représentations que l'on découvre.",
    "desc2": "Les célébrations familiales et aristocratiques ont progressivement laissé une large place aux pujas de quartier et aux créations collectives. À Kolkata, des ateliers, comités, artistes et habitants préparent pendant des mois un événement éphémère. La Durga Puja de Kolkata a été inscrite en 2021 sur la Liste représentative du patrimoine culturel immatériel de l'humanité de l'UNESCO."
  },
  "quand": {
    "eyebrow": "DURGA PUJA",
    "title": "Quand la fête a-t-elle lieu ?",
    "desc": "Le calendrier lunaire place habituellement la fête en septembre ou octobre. Les journées de Shashthi, Saptami, Ashtami, Navami et Dashami forment le cœur des célébrations. Mahalaya marque un autre repère en amont. Pour voyager, choisissez vos jours selon votre intérêt : ateliers avant l'ouverture, pandals pendant la fête ou processions finales. Les horaires locaux varient."
  },
  "traditions": {
    "eyebrow": "DURGA PUJA",
    "title": "Ce que l'on peut voir et comprendre.",
    "image": "/artisan-reference-opt-946.webp",
    "imageAlt": "À Kumartuli, un artisan prépare les représentations de Durga",
    "captionText": "À Kumartuli, un artisan prépare les représentations de Durga.",
    "authorName": "Mike Prince",
    "authorLink": "#",
    "licenseName": "CC BY 2.0",
    "licenseLink": "#",
    "captionNote": "WebP, sans recadrage.",
    "desc": "Les pandals sont des pavillons temporaires, parfois conçus autour d'un thème artistique ou social. Ils abritent des représentations de Durga et de ses enfants. On y entend le dhaak, tambour bengali, et l'on peut observer des prières et des rassemblements. À Dashami, les processions et immersions marquent les adieux à la déesse. Les visites des ateliers de Kumartuli se préparent avant la fête, dans le respect du travail des artisans."
  },
  "importance": {
    "eyebrow": "DURGA PUJA",
    "title": "Pourquoi cette fête compte.",
    "desc": "Durga Puja associe dévotion, création et vie de quartier. Le patrimoine se trouve autant dans les techniques et la coopération que dans les statues achevées. Pour le visiteur, comprendre qui a imaginé un pandal et comment il a été construit donne du sens à la promenade. Il n'est pas nécessaire de partager les croyances pour apprécier ce travail collectif."
  },
  "saveurs": {
    "eyebrow": "DURGA PUJA",
    "title": "Les saveurs et les moments de partage.",
    "desc": "Le bhog, repas offert puis partagé dans certaines pujas, peut comprendre du khichuri et des accompagnements ; la distribution dépend du lieu. Les douceurs bengalies permettent de prolonger la découverte dans une boutique. Demandez avant de participer à un repas communautaire et vérifiez les ingrédients : un moment de partage religieux n'est pas un buffet accessible sans conditions."
  },
  "deroulement": {
    "eyebrow": "DURGA PUJA",
    "title": "La déesse, la famille et la ville",
    "sub1_title": "Durga et Mahishasura",
    "sub1_desc": "Le récit religieux présente Durga affrontant Mahishasura, le démon-buffle. Sa victoire incarne la puissance protectrice de la déesse et la victoire du bien sur le mal. Au Bengale, la fête évoque aussi son retour auprès de sa famille. Ces lectures se complètent : les représentations montrent une figure divine, mais la célébration porte également des sentiments familiers de retour et de séparation.",
    "sub2_title": "Des demeures aux quartiers",
    "sub2_desc": "Des célébrations familiales coexistent avec de grandes pujas communautaires. Les comités de quartier, les artistes et les artisans préparent des installations appelées pandals. Il ne s'agit pas seulement de temples temporaires : leur scénographie peut développer un thème artistique. Les styles varient beaucoup, et une visite de plusieurs quartiers révèle davantage qu'une liste des installations les plus médiatisées.",
    "sub3_title": "Un patrimoine vivant",
    "sub3_desc": "La Durga Puja à Kolkata est inscrite depuis 2021 sur la Liste représentative du patrimoine culturel immatériel de l'humanité de l'UNESCO. Cette reconnaissance concerne une pratique collective, ses savoir-faire et sa transmission. Elle ne transforme pas la fête en spectacle destiné aux touristes. Les habitants restent les premiers acteurs et les espaces de dévotion demandent une présence respectueuse."
  },
  "lieux": {
    "eyebrow": "DURGA PUJA",
    "title": "De l'atelier à l'immersion",
    "sub1_title": "Kumartuli avant les célébrations",
    "sub1_desc": "Le quartier des ateliers permet de voir la fabrication des images de la déesse, lorsque les artisans acceptent des visiteurs. Argile, armatures, peinture et ornements participent à un travail de longue préparation. À l'approche de la fête, les délais sont serrés : demandez l'autorisation, ne touchez pas les œuvres et laissez les passages libres. L'atelier n'est pas un décor installé pour la photographie.",
    "sub2_title": "Les principaux jours",
    "sub2_desc": "Les jours de Shashthi, Saptami, Ashtami, Navami et Dashami structurent la phase principale, avec des rites qui diffèrent selon les communautés. On peut entendre les tambours dhak, voir les offrandes et assister à certains moments publics. Dashami marque les adieux et l'immersion des images. Les processions et accès aux berges sont soumis à l'organisation locale ; on ne s'y rend pas sans vérifier les conditions."
  },
  "reperes": {
    "eyebrow": "DURGA PUJA",
    "title": "Découvrir Kolkata pendant la fête",
    "sub1_title": "Une visite par quartiers",
    "sub1_desc": "Le soir révèle les éclairages et l'énergie de la foule ; une visite plus tôt peut offrir de meilleures conditions pour observer la création artistique. Choisissez un ensemble cohérent de quartiers et un point de retour, plutôt qu'un trajet traversant toute la ville. Les fermetures de circulation et les files d'attente peuvent transformer les temps de déplacement. Une promenade guidée doit garder des pauses.",
    "sub2_title": "Le bhog et les questions pratiques",
    "sub2_desc": "Le bhog est une nourriture offerte dans le contexte rituel, puis parfois partagée selon les usages de la puja. Il ne faut pas supposer qu'un repas est servi à tout moment ni que chaque lieu accueille les visiteurs de la même manière. Portez une tenue confortable, demandez avant de photographier une cérémonie et évitez le flash près des personnes en prière. Pour les enfants, choisissez une visite courte et un lieu moins dense."
  },
  "visite": {
    "eyebrow": "DURGA PUJA",
    "title": "Vivre la fête à votre rythme.",
    "desc1": "À Kolkata, sélectionnez quelques pandals proches plutôt qu'un circuit qui traverse toute la ville. Une visite de jour permet de lire les détails ; une courte sortie le soir révèle les lumières, avec une affluence plus forte. Un guide aide à relier les images au récit et à lire les thèmes, mais ne garantit pas de contourner les files ou les fermetures temporaires.",
    "desc2": "Prévoyez des pauses, un point de rendez-vous et des déplacements souples. Les rues peuvent être réglementées pendant les rassemblements. Demandez avant de photographier des fidèles ou les ateliers, et ne bloquez pas les passages pour cadrer une image. Les immersions demandent une observation à distance dans les zones autorisées ; elles ne constituent pas une activité où le visiteur intervient librement."
  },
  "sources": {
    "eyebrow": "POUR ALLER PLUS LOIN",
    "title": "Sources officielles et informations utiles.",
    "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
    "link1_label": "Incredible India · traditions de Durga Puja",
    "link1_url": "#",
    "link2_label": "UNESCO · la Durga Puja à Kolkata, en français",
    "link2_url": "#"
  },
  "split": {
    "title": "Un voyage, pas seulement un événement.",
    "desc1": "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
    "desc2": "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
  },
  "context": {
    "eyebrow": "LE REGARD INDEORA",
    "title": "Une ville qui se transforme.",
    "desc": "Les créations éphémères et les quartiers donnent à Kolkata un rythme particulier. Nous cherchons un équilibre entre découverte, marche et temps de pause.",
    "aside_eyebrow": "POUR BIEN LE VIVRE",
    "aside_desc": "La circulation et la foule peuvent modifier les déplacements. Les visites se préparent avec souplesse, un accompagnement local et des hébergements bien situés.",
    "aside_link_text": "Imaginer mon voyage autour de cette fête",
    "aside_link_url": "/creer-mon-voyage?envie=durga-puja"
  }
};

  const articlesTheme = pageSettings['page_durga_puja_theme_articles'] || null;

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
              {hero.breadcrumbText || 'Kolkata, l’énergie de Durga Puja — voyage autour des festivals en Inde'}
            </span>
          </nav>

          <img
            src={hero.image || '/varanasi-opt-1600.webp'}
            alt={hero.imageAlt || "Les ghats de Varanasi, illustration d’une étape au bord du Gange"}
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
                {guideIntro.fact1_value || "Septembre–octobre"}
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
                {guideIntro.fact2_label || "RÉGIONS À DÉCOUVRIR"}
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
                {guideIntro.fact2_value || "Kolkata et Bengale occidental"}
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
                {guideIntro.fact3_label || "AVANT DE RÉSERVER"}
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
                {guideIntro.fact3_value || "Vérifier la date, les accès et le programme de votre année avec l'organisateur."}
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
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.origines?.eyebrow || "DURGA PUJA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.origines?.title || "Le nom, les origines et les récits."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc1}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc2}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="quand" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.quand?.eyebrow || "DURGA PUJA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.quand?.title || "Quand la fête a-t-elle lieu ?"}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.quand?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="traditions" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.traditions?.eyebrow || "DURGA PUJA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.traditions?.title || "Ce que l'on peut voir et comprendre."}</h2>
              <figure className="hc-figure" style={getStyleObj(articlesTheme?.figure)}>
                <img
                  src={articles.traditions?.image || "/artisan-reference-opt-946.webp"}
                  alt={articles.traditions?.imageAlt || "À Kumartuli, un artisan prépare les représentations de Durga"}
                  style={getStyleObj(articlesTheme?.image)}
                />
                <figcaption style={getStyleObj(articlesTheme?.caption)}>
                  {articles.traditions?.captionText || "À Kumartuli, un artisan prépare les représentations de Durga."}{' '}
                  <a href={articles.traditions?.authorLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.authorName || "Mike Prince"}</a> ·{' '}
                  <a href={articles.traditions?.licenseLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.licenseName || "CC BY 2.0"}</a> · {articles.traditions?.captionNote || "WebP, sans recadrage."}
                </figcaption>
              </figure>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.traditions?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="importance" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.importance?.eyebrow || "DURGA PUJA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.importance?.title || "Pourquoi cette fête compte."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.importance?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="saveurs" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.saveurs?.eyebrow || "DURGA PUJA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.saveurs?.title || "Les saveurs et les moments de partage."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.saveurs?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="le-deroulement" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.deroulement?.eyebrow || "DURGA PUJA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.deroulement?.title || "La déesse, la famille et la ville"}</h2>
              
              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub1_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub1_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub2_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub2_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub3_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub3_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="les-lieux" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.lieux?.eyebrow || "DURGA PUJA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.lieux?.title || "De l'atelier à l'immersion"}</h2>
              
              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub1_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub1_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub2_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="reperes-pratiques" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.reperes?.eyebrow || "DURGA PUJA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.reperes?.title || "Découvrir Kolkata pendant la fête"}</h2>
              
              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub1_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub1_desc}</p>

              <h3 style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub2_title}</h3>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="votre-visite" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.visite?.eyebrow || "DURGA PUJA"}</p>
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
                <li><a href={articles.sources?.link1_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link1_label || "Incredible India · traditions de Durga Puja"}</a></li>
                <li><a href={articles.sources?.link2_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link2_label || "UNESCO · la Durga Puja à Kolkata, en français"}</a></li>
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
            <h2>{articles.context?.title || "Une ville qui se transforme."}</h2>
            <p>{articles.context?.desc || "Les créations éphémères et les quartiers donnent à Kolkata un rythme particulier. Nous cherchons un équilibre entre découverte, marche et temps de pause."}</p>
          </div>
          <aside>
            <p className="eyebrow">{articles.context?.aside_eyebrow || "POUR BIEN LE VIVRE"}</p>
            <p>{articles.context?.aside_desc || "La circulation et la foule peuvent modifier les déplacements. Les visites se préparent avec souplesse, un accompagnement local et des hébergements bien situés."}</p>
            <a className="text-link" href={articles.context?.aside_link_url || "/creer-mon-voyage?envie=durga-puja"}>
              {articles.context?.aside_link_text || "Imaginer mon voyage autour de cette fête"}
            </a>
          </aside>
        </section>

        <section className="page-cta section" style={getStyleObj(ctaTheme?.section)}>
          <p className="eyebrow" style={getStyleObj(ctaTheme?.eyebrow)}>{cta.eyebrow}</p>
          <h2 style={getStyleObj(ctaTheme?.title)}>{cta.title}</h2>
          <p style={getStyleObj(ctaTheme?.desc)}>{cta.desc}</p>
          <a className="button gold" href={cta.buttonLink || "/creer-mon-voyage?envie=Kolkata,%20l%E2%80%99%C3%A9nergie%20de%20Durga%20Puja"} style={getStyleObj(ctaTheme?.button)}>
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