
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

  const hero = pageSettings['page_buddha_purnima_hero'] || {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Bodhgaya, au temps du Bouddha — voyage autour des festivals en Inde",
    "image": "/ladakh-opt-1600.webp",
    "imageAlt": "Monastère bouddhiste de Thiksey au Ladakh, illustration de la tradition bouddhiste",
    "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    "title": "Bodhgaya, au temps du Bouddha",
    "desc": "Buddha Purnima rassemble les pratiquants autour de lieux essentiels de la tradition bouddhique. Le voyage invite à comprendre et à observer."
  };

  const heroTheme = pageSettings['page_buddha_purnima_theme_hero'] || null;

  const postage = pageSettings['page_buddha_purnima_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = pageSettings['page_buddha_purnima_theme_postage'] || null;

  const guideIntroTheme = pageSettings['page_buddha_purnima_theme_guide_intro'] || null;

  const guideIntro = pageSettings['page_buddha_purnima_guide_intro'] || {
    "eyebrow": "COMPRENDRE AVANT DE PARTIR",
    "title": "Buddha Purnima : les repères essentiels",
    "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    "fact1_label": "PÉRIODE HABITUELLE",
    "fact1_value": "Avril–mai",
    "fact2_label": "OÙ VOYAGER",
    "fact2_value": "Bihar & Sarnath",
    "fact3_label": "À PRÉVOIR",
    "fact3_value": "Dates à confirmer pour votre année"
  };

  const navLinks = pageSettings['page_buddha_purnima_nav'] || [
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

  const navTheme = pageSettings['page_buddha_purnima_theme_nav'] || null;

  const cta = pageSettings['page_buddha_purnima_cta'] || {
    "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
    "title": "Et si nous en parlions ?",
    "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    "buttonText": "Créons votre voyage",
    "buttonLink": "/creer-mon-voyage?envie=Bodhgaya,%20au%20temps%20du%20Bouddha"
  };

  const why = pageSettings['page_buddha_purnima_why'] || {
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

  const ctaTheme = pageSettings['page_buddha_purnima_theme_cta'] || null;
  const whyTheme = pageSettings['page_buddha_purnima_theme_why'] || null;

  const articles = pageSettings['page_buddha_purnima_articles'] || {
    "origines": {
      "eyebrow": "BUDDHA PURNIMA",
      "title": "Le nom, les origines et les récits.",
      "desc1": "Purnima signifie « pleine lune ». Buddha Purnima est liée à la pleine lune de Vaisakha ; le nom Vesak est également employé dans de nombreux pays. Selon les traditions bouddhiques, cette période commémore la naissance de Siddhartha Gautama, son éveil et son entrée dans le parinirvana. Les calendriers et la manière de commémorer ces événements peuvent différer entre communautés.",
      "desc2": "Le parcours du Bouddha relie des lieux distincts : Lumbini, aujourd'hui au Népal, pour sa naissance ; Bodhgaya pour l'éveil ; Sarnath pour le premier enseignement ; Kushinagar pour le parinirvana. La fête ne les rassemble pas géographiquement. Elle invite à lire cette trajectoire spirituelle, de la recherche de Siddhartha à la transmission de ses enseignements, plutôt qu'à chercher un spectacle unique."
    },
    "quand": {
      "eyebrow": "BUDDHA PURNIMA",
      "title": "Quand la fête a-t-elle lieu ?",
      "desc": "La fête tombe généralement en avril ou mai, à une date lunaire qui change chaque année. Les monastères de différentes traditions peuvent suivre des calendriers propres. Confirmez la cérémonie et son lieu avant de prévoir un séjour centré sur elle. Une visite de Bodhgaya pendant cette période demande aussi d'anticiper la chaleur et l'affluence."
    },
    "traditions": {
      "eyebrow": "BUDDHA PURNIMA",
      "title": "Ce que l'on peut voir et comprendre.",
      "image": "/festival-buddha-purnima-960.webp",
      "imageAlt": "Temple de la Mahabodhi à Bodh Gaya",
      "captionText": "Temple de la Mahabodhi à Bodh Gaya — vue du lieu, hors célébration de Buddha Purnima.",
      "authorName": "Amitabha Gupta",
      "authorLink": "#",
      "licenseName": "CC BY 4.0",
      "licenseLink": "#",
      "captionNote": "WebP, sans recadrage.",
      "desc": "On peut observer des offrandes de fleurs et de lampes, entendre des récitations et assister, lorsque cela est autorisé, à des temps de méditation. Certains lieux pratiquent le bain symbolique d'une statue du Bouddha. Les dons et les actions de générosité ont également leur place. Il s'agit de pratiques religieuses : on peut regarder sans participer et sans interrompre les personnes recueillies."
    },
    "importance": {
      "eyebrow": "BUDDHA PURNIMA",
      "title": "Pourquoi cette fête compte.",
      "desc": "La compassion, la conduite éthique et l'attention aux autres donnent sens à la journée. La valeur du voyage est dans la compréhension des gestes : une fleur peut rappeler l'impermanence, une lampe évoquer la clarté. Les explications doivent respecter la diversité du bouddhisme. Une rencontre avec un enseignant, si elle est acceptée et préparée, apporte davantage qu'un commentaire général sur la « spiritualité »."
    },
    "saveurs": {
      "eyebrow": "BUDDHA PURNIMA",
      "title": "Les saveurs et les moments de partage.",
      "desc": "Il n'existe pas de menu unique de Buddha Purnima dans toute l'Inde. Les offrandes et repas changent selon les lieux et les communautés. Demandez ce qui est destiné à être partagé et ce qui relève d'un rituel. Pour un repas à l'extérieur, une table calme et des préparations simples permettent de conserver le rythme contemplatif de la journée."
    },
    "deroulement": {
      "eyebrow": "BUDDHA PURNIMA",
      "title": "Comprendre Vesak et les lieux du Bouddha",
      "sub1_title": "Trois moments de la vie du Bouddha",
      "sub1_desc": "De nombreuses traditions bouddhiques associent Vesak à la naissance du Bouddha, à son éveil et à sa disparition, appelée parinirvana. Buddha Purnima est le nom courant de cette célébration en Inde. Les communautés n'utilisent pas toutes le même calendrier ni les mêmes formes rituelles ; le visiteur doit se renseigner sur le lieu précis plutôt que supposer une pratique uniforme.",
      "sub2_title": "Ne pas confondre les sites",
      "sub2_desc": "Lumbini, aujourd'hui au Népal, est associé à la naissance. Bodhgaya, au Bihar, est le lieu de l'éveil. Sarnath, près de Varanasi, est lié au premier enseignement ; Kushinagar, en Uttar Pradesh, au parinirvana. Ces repères expliquent pourquoi plusieurs lieux accueillent des célébrations. Ils sont éloignés : un voyage qui les réunit nécessite du temps et une organisation adaptée.",
      "sub3_title": "Une journée de recueillement",
      "sub3_desc": "Offrandes, chants, enseignements et temps de méditation peuvent rythmer la journée. Certaines personnes privilégient également les actes de générosité. Ce qui est accessible dépend du monastère et de la communauté. Pour le visiteur, rester un moment sans photographier peut être aussi instructif qu'une explication : la fête se comprend dans la concentration des participants."
    },
    "lieux": {
      "eyebrow": "BUDDHA PURNIMA",
      "title": "Bodhgaya et Sarnath : deux façons d'approcher la fête",
      "sub1_title": "À Bodhgaya",
      "sub1_desc": "Le complexe de la Mahabodhi est au centre du pèlerinage. Les monastères de différentes traditions présents dans la ville permettent de percevoir la diversité du monde bouddhique. Il faut distinguer une visite architecturale, une cérémonie ouverte au public et une pratique guidée : l'accès à l'une ne donne pas automatiquement accès aux autres. Vérifiez les règles concernant les appareils et les photographies.",
      "sub2_title": "À Sarnath",
      "sub2_desc": "Le lieu invite à comprendre la transmission de l'enseignement après l'éveil. La découverte peut associer les vestiges, les monuments et, selon les horaires, le musée. Les cérémonies possèdent leur propre déroulement, indépendant des ouvertures des sites. Depuis Varanasi, prévoyez une excursion laissant un vrai temps sur place ; la distance seule ne suffit pas à estimer les trajets dans la circulation."
    },
    "reperes": {
      "eyebrow": "BUDDHA PURNIMA",
      "title": "Se préparer à une visite paisible",
      "sub1_title": "Purnima, Dharma, sangha",
      "sub1_desc": "Purnima signifie pleine lune. Dharma peut désigner ici l'enseignement du Bouddha ; sangha, la communauté des pratiquants, avec un sens plus précis selon les traditions. Ces mots aident à lire les explications sur place. Ils ne remplacent pas une présentation des différences entre écoles : un guide attentif évitera d'attribuer un seul rite à tous les bouddhistes.",
      "sub2_title": "Faut-il pratiquer pour venir ?",
      "sub2_desc": "Il est possible d'observer les espaces ouverts aux visiteurs sans être bouddhiste. Demandez avant de rejoindre un groupe assis ou de recevoir un enseignement, et évitez de traverser une assemblée en prière. La saison peut être très chaude : gardez des pauses et de l'eau à disposition. Une expérience de méditation se choisit selon votre niveau et la langue de l'encadrement, pas seulement selon le décor."
    },
    "visite": {
      "eyebrow": "BUDDHA PURNIMA",
      "title": "Vivre la fête à votre rythme.",
      "desc1": "Choisissez Bodhgaya pour comprendre le lieu de l'éveil ou Sarnath pour découvrir les premiers enseignements près de Varanasi. Un parcours entre plusieurs sites bouddhiques demande plusieurs jours et des déplacements organisés. Gardez une visite accompagnée courte, puis du temps pour observer ; une séance de méditation se réserve seulement auprès d'un lieu qui accueille réellement les visiteurs.",
      "desc2": "Portez une tenue respectueuse, parlez doucement et vérifiez les règles sur les appareils photo et les téléphones. Une cérémonie n'est pas un décor où se déplacer librement. Au printemps, privilégiez les heures moins chaudes et ménagez des pauses. La présence d'une fête ne garantit ni une audience avec un religieux ni l'accès à tous les espaces d'un monastère."
    },
    "sources": {
      "eyebrow": "POUR ALLER PLUS LOIN",
      "title": "Sources officielles et informations utiles.",
      "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
      "link1_label": "Incredible India · Buddha Purnima",
      "link1_url": "#",
      "link2_label": "Incredible India · repères de la fête",
      "link2_url": "#"
    },
    "split": {
      "title": "Un voyage, pas seulement un événement.",
      "desc1": "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
      "desc2": "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
    },
    "context": {
      "eyebrow": "LE REGARD INDEORA",
      "title": "Observer, comprendre, respecter.",
      "desc": "Les lieux de pèlerinage accueillent des pratiquants venus de plusieurs traditions. Une visite accompagnée permet d’apporter du contexte sans interrompre les temps religieux.",
      "aside_eyebrow": "POUR BIEN LE VIVRE",
      "aside_desc": "Nous vérifions les horaires et les conditions d’accès, et conservons des temps libres. Les distances entre Bodhgaya et les autres étapes demandent une préparation attentive.",
      "aside_link_text": "Imaginer mon voyage autour de cette fête",
      "aside_link_url": "/creer-mon-voyage?envie=buddha-purnima"
    }
  };

  const articlesTheme = pageSettings['page_buddha_purnima_theme_articles'] || null;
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
              {hero.breadcrumbText || 'Bodhgaya, au temps du Bouddha — voyage autour des festivals en Inde'}
            </span>
          </nav>

          <img
            src={hero.image || '/ladakh-opt-1600.webp'}
            alt={hero.imageAlt || "Monastère bouddhiste de Thiksey au Ladakh, illustration de la tradition bouddhiste"}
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
                {guideIntro.fact1_value || "Avril–mai"}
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
                {guideIntro.fact2_value || "Bihar & Sarnath"}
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

  @media (max-width: 900px) {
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
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.origines?.eyebrow || "BUDDHA PURNIMA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.origines?.title || "Le nom, les origines et les récits."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc1}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.origines?.desc2}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="quand" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.quand?.eyebrow || "BUDDHA PURNIMA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.quand?.title || "Quand la fête a-t-elle lieu ?"}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.quand?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="traditions" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.traditions?.eyebrow || "BUDDHA PURNIMA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.traditions?.title || "Ce que l'on peut voir et comprendre."}</h2>
              <figure className="hc-figure" style={getStyleObj(articlesTheme?.figure)}>
                <img
                  src={articles.traditions?.image || "/festival-buddha-purnima-960.webp"}
                  alt={articles.traditions?.imageAlt || "Temple de la Mahabodhi à Bodh Gaya"}
                  style={getStyleObj(articlesTheme?.image)}
                />
                <figcaption style={getStyleObj(articlesTheme?.caption)}>
                  {articles.traditions?.captionText || "Temple de la Mahabodhi à Bodh Gaya — vue du lieu, hors célébration de Buddha Purnima."}<br />
                  <a href={articles.traditions?.authorLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.authorName || "Amitabha Gupta"}</a> · <a href={articles.traditions?.licenseLink || "#"} target="_blank" rel="noopener noreferrer">{articles.traditions?.licenseName || "CC BY 4.0"}</a> · {articles.traditions?.captionNote || "WebP, sans recadrage."}
                </figcaption>
              </figure>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.traditions?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="importance" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.importance?.eyebrow || "BUDDHA PURNIMA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.importance?.title || "Pourquoi cette fête compte."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.importance?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="saveurs" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.saveurs?.eyebrow || "BUDDHA PURNIMA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.saveurs?.title || "Les saveurs et les moments de partage."}</h2>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.saveurs?.desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="le-deroulement" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.deroulement?.eyebrow || "BUDDHA PURNIMA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.deroulement?.title || "Comprendre Vesak et les lieux du Bouddha"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub2_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.deroulement?.sub3_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.deroulement?.sub3_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="les-lieux" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.lieux?.eyebrow || "BUDDHA PURNIMA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.lieux?.title || "Bodhgaya et Sarnath : deux façons d'approcher la fête"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.lieux?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.lieux?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="reperes-pratiques" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.reperes?.eyebrow || "BUDDHA PURNIMA"}</p>
              <h2 style={getStyleObj(articlesTheme?.title)}>{articles.reperes?.title || "Se préparer à une visite paisible"}</h2>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub1_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub1_desc}</p>
              <p className="hc-subtitle" style={getStyleObj(articlesTheme?.subtitle)}>{articles.reperes?.sub2_title}</p>
              <p style={getStyleObj(articlesTheme?.desc)}>{articles.reperes?.sub2_desc}</p>
            </article>

            <hr className="hc-divider" style={getStyleObj(articlesTheme?.divider)} />

            <article id="votre-visite" className="hc-article" style={getStyleObj(articlesTheme?.article)}>
              <p className="eyebrow" style={getStyleObj(articlesTheme?.eyebrow)}>{articles.visite?.eyebrow || "BUDDHA PURNIMA"}</p>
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
                <li><a href={articles.sources?.link1_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link1_label || "Incredible India · Buddha Purnima"}</a></li>
                <li><a href={articles.sources?.link2_url || "#"} target="_blank" rel="noopener noreferrer" style={getStyleObj(articlesTheme?.link)}>{articles.sources?.link2_label || "Incredible India · repères de la fête"}</a></li>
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
              href={articles.context?.aside_link_url || "/creer-mon-voyage?envie=buddha-purnima"}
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
