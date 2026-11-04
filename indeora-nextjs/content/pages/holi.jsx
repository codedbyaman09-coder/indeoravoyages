export default function Page({ pageSettings = {} }) {
  const hero = pageSettings['page_holi_hero'] || {
    breadcrumbHome: "Accueil",
    breadcrumbDestinations: "Inspirations",
    breadcrumbText: "Holi, le printemps en couleurs — voyage autour des festivals en Inde",
    image: "/holi-opt-1600.webp",
    imageAlt: "Holi, le printemps en couleurs",
    eyebrow: "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    title: "Holi, le printemps en couleurs",
    desc: "La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations."
  };

  const heroTheme = pageSettings['page_holi_theme_hero'] || null;

  const postage = pageSettings['page_holi_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = pageSettings['page_holi_theme_postage'] || null;

  const guideIntro = pageSettings['page_holi_guide_intro'] || {
    eyebrow: "COMPRENDRE AVANT DE PARTIR",
    title: "Holi : les repères essentiels",
    desc: "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    fact1_label: "Période habituelle",
    fact1_value: "Février–mars",
    fact2_label: "Régions à découvrir",
    fact2_value: "Rajasthan, Braj et Inde du Nord",
    fact3_label: "Avant de réserver",
    fact3_value: "Vérifier la date, les accès et le programme de votre année avec l'organisateur."
  };

  const guideIntroTheme = pageSettings['page_holi_theme_guide_intro'] || null;

  const navLinks = pageSettings['page_holi_nav'] || [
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

  const navTheme = pageSettings['page_holi_theme_nav'] || null;

  const region = pageSettings['page_holi_region'] || {
    title: "Holi, le printemps en couleurs.",
    image: "/holi-opt-1600.webp",
    imageAlt: "Holi, le printemps en couleurs",
    caption: "",
    desc1: "La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations.",
    desc2: "Les dates de l’année, les lieux de célébration et les disponibilités sont vérifiés avant de construire le parcours."
  };

  const regionTheme = pageSettings['page_holi_theme_region'] || null;

  const articles = pageSettings['page_holi_articles'] || {
    origines: {
      eyebrow: "HOLI",
      title: "Le nom, les origines et les récits.",
      desc1: "Holi est une fête hindoue du printemps, connue pour les poudres colorées échangées entre proches. Son nom est traditionnellement rapproché de Holika. Dans un récit largement transmis, le roi Hiranyakashipu exige que son fils Prahlad renonce à sa dévotion envers Vishnu. Holika tente de le détruire dans un feu : Prahlad survit, tandis qu'elle périt. Ce récit religieux exprime la victoire de la foi et du bien sur l'abus de pouvoir ; ce n'est pas un événement historique daté.",
      desc2: "Dans le Braj, autour de Mathura et de Vrindavan, les célébrations évoquent aussi Krishna et Radha. Les jeux de couleurs y prennent une dimension affective et dévotionnelle. Plusieurs traditions se rencontrent donc sous un même nom : raconter Holi uniquement comme une bataille de poudre ferait oublier ses récits, son caractère saisonnier et ses liens familiaux."
    },
    quand: {
      eyebrow: "HOLI",
      title: "Quand la fête a-t-elle lieu ?",
      desc: "Holi suit le calendrier lunaire, autour de la pleine lune du mois de Phalguna, généralement en février ou mars. Le feu de Holika Dahan précède le jour principal des couleurs. Dans le Braj, certains événements commencent bien avant celui-ci et possèdent leur propre calendrier. Il faut choisir la date d'une célébration précise, et pas seulement celle du jour férié national."
    },
    traditions: {
      eyebrow: "HOLI",
      title: "Ce que l'on peut voir et comprendre.",
      image: "/holi-opt-960.webp",
      imageAlt: "Holi : une célébration de couleurs et de rencontres",
      captionText: "Holi : une célébration de couleurs et de rencontres.",
      authorName: "Imghosh anjan",
      authorLink: "#",
      licenseName: "CC BY-SA 4.0",
      licenseLink: "#",
      captionNote: "WebP, sans recadrage.",
      desc: "La veille, les feux rassemblent les habitants autour de Holika Dahan. Le lendemain, le gulal, poudre colorée, les jeux d'eau et la musique donnent à la fête une autre énergie. Selon le lieu, on observe des chants de temple, des rencontres de voisinage ou des rassemblements publics. Les coutumes du Braj diffèrent d'une célébration dans une famille du Rajasthan : on ne retrouve pas tous les rites partout."
    },
    importance: {
      eyebrow: "HOLI",
      title: "Pourquoi cette fête compte.",
      desc: "Le renouveau du printemps rejoint l'idée de se retrouver et de laisser derrière soi les tensions du passé. Pour le visiteur, l'intérêt est de comprendre à qui les gestes s'adressent : une couleur sur le visage peut accompagner une salutation, un jeu entre amis ou un moment de dévotion. La fête permet de découvrir une sociabilité, au-delà des images spectaculaires."
    },
    saveurs: {
      eyebrow: "HOLI",
      title: "Les saveurs et les moments de partage.",
      desc: "Les gujiyas, petits chaussons sucrés, et le thandai, boisson aux fruits secs et aux épices, font partie des saveurs associées à Holi dans le Nord. Les recettes changent selon les familles. Demandez la composition du thandai : certaines versions contiennent du bhang, une préparation à base de cannabis. Un atelier de pâtisserie ou une dégustation sans bhang permet de découvrir la fête autrement."
    },
    deroulement: {
      eyebrow: "HOLI",
      title: "Les deux temps de Holi",
      sub1_title: "Avant les couleurs : Holika Dahan",
      sub1_desc: "Le feu de la veille donne un sens au lendemain. Il renvoie au récit de Prahlad, enfant fidèle à Vishnu malgré les menaces de son père, et de Holika, dont la protection contre le feu ne la sauve pas. Dans cette tradition, la dévotion triomphe de l'arrogance. Observer le rassemblement avec un guide permet de comprendre les offrandes et les gestes, sans se placer au milieu du rite.",
      sub2_title: "Le lendemain : se retrouver",
      sub2_desc: "Le jour des couleurs, l'espace ordinaire change : voisins, proches et amis se saluent autrement. Il est possible de partager la fête sans entrer dans un grand rassemblement. Une cour, un jardin ou une rencontre préparée conviennent mieux aux personnes qui souhaitent comprendre les coutumes et garder un moment calme. La participation reste un choix : on demande avant de toucher le visage ou de lancer de l'eau.",
      sub3_title: "Après la fête : retrouver la ville",
      sub3_desc: "Ne prévoyez pas une succession de visites de monuments immédiatement après les couleurs. Laissez un temps pour vous laver, vous reposer et changer de vêtements. Les circulations et les ouvertures peuvent être différentes ce jour-là. Le voyage gagne à inclure la préparation et le lendemain : les conversations sur la fête éclairent souvent ce que l'on vient de voir."
    },
    lieux: {
      eyebrow: "HOLI",
      title: "Une fête, plusieurs régions",
      sub1_title: "Mathura et Vrindavan",
      sub1_desc: "Le Braj est associé à l'enfance et aux récits de Krishna. Les temples et les villages ont leurs propres célébrations : chants, fleurs, couleurs et rassemblements peuvent se succéder sur plusieurs jours. Barsana est connue pour Lathmar Holi, une tradition de jeu rituel qui ne ressemble pas à une simple fête de rue. Les foules y sont importantes ; choisir le lieu exact compte autant que choisir la date.",
      sub2_title: "Rajasthan et Bengale",
      sub2_desc: "Au Rajasthan, une expérience avec des habitants permet de découvrir les préparatifs et les salutations sans réduire Holi à la photographie. Au Bengale, Dol et certaines fêtes du printemps donnent une place particulière aux chants et à la dévotion. Ces variantes ne sont pas interchangeables : demandez quel événement sera réellement accessible, à quel moment et avec quel accompagnement."
    },
    reperes: {
      eyebrow: "HOLI",
      title: "Les mots et les questions de la fête",
      sub1_title: "Gulal, gujiya, thandai",
      sub1_desc: "Gulal désigne la poudre colorée ; gujiya, un chausson sucré fréquent dans les célébrations du Nord ; thandai, une boisson à base de lait, de fruits à coque et d'épices. Demandez une version sans bhang, car certaines préparations en contiennent. Les recettes varient et les produits laitiers nécessitent les mêmes précautions alimentaires que durant le reste du voyage.",
      sub2_title: "Peut-on venir avec des enfants ?",
      sub2_desc: "Une rencontre privée ou un petit événement organisé est généralement plus facile à adapter qu'une foule dense. Avant de choisir, précisez les âges, la tolérance au bruit et le souhait de participer ou seulement regarder. Prévoyez un lieu où se retirer, protégez les yeux et les appareils, et évitez de tester des poudres dont la composition est inconnue."
    },
    visite: {
      eyebrow: "HOLI",
      title: "Vivre la fête à votre rythme.",
      desc1: "Choisissez entre un petit groupe, une rencontre préparée et un événement public selon votre aisance avec les couleurs, l'eau et la foule. Le Rajasthan permet d'associer la fête à Jaipur, aux villages et aux ateliers ; Mathura et Vrindavan conviennent surtout à un voyage centré sur les traditions du Braj. Une invitation dans une maison se prépare avec l'accord de ses habitants : elle ne constitue pas un accès automatique.",
      desc2: "Prévoyez une tenue que les pigments peuvent marquer, protégez votre téléphone et demandez avant de colorer ou de photographier quelqu'un. Gardez une possibilité de rester à l'écart. Le plus agréable est souvent d'observer les préparatifs, de comprendre le feu de la veille, puis de choisir une célébration accompagnée plutôt que de multiplier les lieux dans la même journée."
    },
    sources: {
      eyebrow: "POUR ALLER PLUS LOIN",
      title: "Sources officielles et informations utiles.",
      desc: "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
      link1_label: "Incredible India · traditions de Holi",
      link1_url: "#",
      link2_label: "Rajasthan Tourism · fêtes et festivals",
      link2_url: "#"
    }
  };

  const articlesTheme = pageSettings['page_holi_theme_articles'] || null;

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

  const voyage = pageSettings['page_holi_voyage'] || {
    title: "Un voyage,\npas seulement\nun événement.",
    desc1: "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
    desc2: "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
  };

  const voyageTheme = pageSettings['page_holi_theme_voyage'] || null;

  const regard = pageSettings['page_holi_regard'] || {
    topLinkText: "Retrouver les inspirations de la saison",
    topLinkUrl: "/inspirations#janvier",
    eyebrow: "LE REGARD INDEORA",
    title: "Choisir sa façon de célébrer.",
    desc: "Dans une ville, en petit comité ou avec une rencontre préparée : la même fête peut se vivre de plusieurs façons. Nous discutons de votre aisance avec les couleurs, l’eau et l’affluence avant de choisir le cadre.",
    asideEyebrow: "POUR BIEN LE VIVRE",
    asideDesc: "Prévoir une tenue que les couleurs peuvent marquer, protéger le matériel photographique et conserver la possibilité de rester à l’écart. Le programme privilégie un accompagnement et des temps de pause.",
    asideLinkText: "Imaginer mon voyage autour de cette fête",
    asideLinkUrl: "/creer-mon-voyage?envie=holi"
  };

  const regardTheme = pageSettings['page_holi_theme_regard'] || null;

  const cta = pageSettings['page_holi_cta'] || {
    eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
    title: "Et si nous en parlions ?",
    desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    buttonText: "Créons votre voyage",
    buttonLink: "/creer-mon-voyage?envie=Holi,%20le%20printemps%20en%20couleurs"
  };

  const why = pageSettings['page_holi_why'] || {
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
  return (
    <>
      <a className={"skip-link"} href={"#main-content"}>
        {"Aller au contenu"}
      </a>
      <main id={"main-content"}>
        <section
          className={"page-hero"}
          style={heroTheme?.section ? {
            ...(heroTheme.section.backgroundColor ? { backgroundColor: heroTheme.section.backgroundColor } : {}),
            ...(heroTheme.section.margin ? { margin: heroTheme.section.margin } : {}),
            ...(heroTheme.section.padding ? { padding: heroTheme.section.padding } : {}),
            ...(heroTheme.section.border ? { border: heroTheme.section.border } : {}),
            ...(heroTheme.section.borderRadius ? { borderRadius: heroTheme.section.borderRadius } : {}),
            ...(heroTheme.section.width ? { width: heroTheme.section.width } : {}),
            ...(heroTheme.section.height ? { height: heroTheme.section.height } : {})
          } : undefined}
        >
          <nav
            className={"hero-breadcrumbs"}
            aria-label={"Fil d’Ariane"}
            style={heroTheme?.breadcrumbs ? {
              ...(heroTheme.breadcrumbs.color ? { color: heroTheme.breadcrumbs.color } : {}),
              ...(heroTheme.breadcrumbs.backgroundColor ? { backgroundColor: heroTheme.breadcrumbs.backgroundColor } : {}),
              ...(heroTheme.breadcrumbs.fontSize ? { fontSize: heroTheme.breadcrumbs.fontSize } : {}),
              ...(heroTheme.breadcrumbs.fontWeight ? { fontWeight: heroTheme.breadcrumbs.fontWeight } : {}),
              ...(heroTheme.breadcrumbs.fontFamily ? { fontFamily: heroTheme.breadcrumbs.fontFamily } : {}),
              ...(heroTheme.breadcrumbs.letterSpacing ? { letterSpacing: heroTheme.breadcrumbs.letterSpacing } : {}),
              ...(heroTheme.breadcrumbs.lineHeight ? { lineHeight: heroTheme.breadcrumbs.lineHeight } : {}),
              ...(heroTheme.breadcrumbs.margin ? { margin: heroTheme.breadcrumbs.margin } : {}),
              ...(heroTheme.breadcrumbs.padding ? { padding: heroTheme.breadcrumbs.padding } : {})
            } : undefined}
          >
            <a href={"/"}>{hero.breadcrumbHome || 'Accueil'}</a>
            <span>{"/"}</span>
            <span>
              {hero.breadcrumbText || 'Holi, le printemps en couleurs — voyage autour des festivals en Inde'}
            </span>
          </nav>
          <img
            src={hero.image || "/holi-opt-1600.webp"}
            alt={hero.imageAlt || "Holi, le printemps en couleurs"}
            width={"1920"}
            height={"1280"}
            decoding={"async"}
            fetchPriority={"high"}
            sizes={"100vw"}
            style={heroTheme?.image ? {
              ...(heroTheme.image.objectFit ? { objectFit: heroTheme.image.objectFit } : {}),
              ...(heroTheme.image.objectPosition ? { objectPosition: heroTheme.image.objectPosition } : {}),
              ...(heroTheme.image.width ? { width: heroTheme.image.width } : {}),
              ...(heroTheme.image.height ? { height: heroTheme.image.height } : {}),
              ...(heroTheme.image.borderRadius ? { borderRadius: heroTheme.image.borderRadius } : {}),
              ...(heroTheme.image.margin ? { margin: heroTheme.image.margin } : {}),
              ...(heroTheme.image.padding ? { padding: heroTheme.image.padding } : {})
            } : undefined}
          />
          <div
            style={heroTheme?.content ? {
              ...(heroTheme.content.backgroundColor ? { backgroundColor: heroTheme.content.backgroundColor } : {}),
              ...(heroTheme.content.margin ? { margin: heroTheme.content.margin } : {}),
              ...(heroTheme.content.padding ? { padding: heroTheme.content.padding } : {}),
              ...(heroTheme.content.width ? { width: heroTheme.content.width } : {}),
              ...(heroTheme.content.maxWidth ? { maxWidth: heroTheme.content.maxWidth } : {})
            } : undefined}
          >
            <p
              className={"eyebrow"}
              style={heroTheme?.eyebrow ? {
                ...(heroTheme.eyebrow.color ? { color: heroTheme.eyebrow.color } : {}),
                ...(heroTheme.eyebrow.backgroundColor ? { backgroundColor: heroTheme.eyebrow.backgroundColor } : {}),
                ...(heroTheme.eyebrow.fontSize ? { fontSize: heroTheme.eyebrow.fontSize } : {}),
                ...(heroTheme.eyebrow.fontWeight ? { fontWeight: heroTheme.eyebrow.fontWeight } : {}),
                ...(heroTheme.eyebrow.fontFamily ? { fontFamily: heroTheme.eyebrow.fontFamily } : {}),
                ...(heroTheme.eyebrow.textAlign ? { textAlign: heroTheme.eyebrow.textAlign } : {}),
                ...(heroTheme.eyebrow.textTransform ? { textTransform: heroTheme.eyebrow.textTransform } : {}),
                ...(heroTheme.eyebrow.letterSpacing ? { letterSpacing: heroTheme.eyebrow.letterSpacing } : {}),
                ...(heroTheme.eyebrow.lineHeight ? { lineHeight: heroTheme.eyebrow.lineHeight } : {}),
                ...(heroTheme.eyebrow.margin ? { margin: heroTheme.eyebrow.margin } : {}),
                ...(heroTheme.eyebrow.padding ? { padding: heroTheme.eyebrow.padding } : {})
              } : undefined}
            >
              {hero.eyebrow}
            </p>
            <h1
              style={heroTheme?.title ? {
                ...(heroTheme.title.color ? { color: heroTheme.title.color } : {}),
                ...(heroTheme.title.backgroundColor ? { backgroundColor: heroTheme.title.backgroundColor } : {}),
                ...(heroTheme.title.fontSize ? { fontSize: heroTheme.title.fontSize } : {}),
                ...(heroTheme.title.fontWeight ? { fontWeight: heroTheme.title.fontWeight } : {}),
                ...(heroTheme.title.fontFamily ? { fontFamily: heroTheme.title.fontFamily } : {}),
                ...(heroTheme.title.textAlign ? { textAlign: heroTheme.title.textAlign } : {}),
                ...(heroTheme.title.textTransform ? { textTransform: heroTheme.title.textTransform } : {}),
                ...(heroTheme.title.letterSpacing ? { letterSpacing: heroTheme.title.letterSpacing } : {}),
                ...(heroTheme.title.lineHeight ? { lineHeight: heroTheme.title.lineHeight } : {}),
                ...(heroTheme.title.margin ? { margin: heroTheme.title.margin } : {}),
                ...(heroTheme.title.padding ? { padding: heroTheme.title.padding } : {})
              } : undefined}
            >
              {hero.title}
            </h1>
            <p
              style={heroTheme?.desc ? {
                ...(heroTheme.desc.color ? { color: heroTheme.desc.color } : {}),
                ...(heroTheme.desc.backgroundColor ? { backgroundColor: heroTheme.desc.backgroundColor } : {}),
                ...(heroTheme.desc.fontSize ? { fontSize: heroTheme.desc.fontSize } : {}),
                ...(heroTheme.desc.fontWeight ? { fontWeight: heroTheme.desc.fontWeight } : {}),
                ...(heroTheme.desc.fontFamily ? { fontFamily: heroTheme.desc.fontFamily } : {}),
                ...(heroTheme.desc.textAlign ? { textAlign: heroTheme.desc.textAlign } : {}),
                ...(heroTheme.desc.textTransform ? { textTransform: heroTheme.desc.textTransform } : {}),
                ...(heroTheme.desc.letterSpacing ? { letterSpacing: heroTheme.desc.letterSpacing } : {}),
                ...(heroTheme.desc.lineHeight ? { lineHeight: heroTheme.desc.lineHeight } : {}),
                ...(heroTheme.desc.margin ? { margin: heroTheme.desc.margin } : {}),
                ...(heroTheme.desc.padding ? { padding: heroTheme.desc.padding } : {})
              } : undefined}
            >
              {hero.desc}
            </p>
          </div>
        </section>
        <section
          className={"postage-strip"}
          aria-label={"Notre signature"}
          style={postageTheme?.section ? {
            ...(postageTheme.section.backgroundColor ? { backgroundColor: postageTheme.section.backgroundColor } : {}),
            ...(postageTheme.section.margin ? { margin: postageTheme.section.margin } : {}),
            ...(postageTheme.section.padding ? { padding: postageTheme.section.padding } : {}),
            ...(postageTheme.section.border ? { border: postageTheme.section.border } : {}),
            ...(postageTheme.section.borderRadius ? { borderRadius: postageTheme.section.borderRadius } : {}),
            ...(postageTheme.section.width ? { width: postageTheme.section.width } : {}),
            ...(postageTheme.section.height ? { height: postageTheme.section.height } : {}),
            ...(postageTheme.section.gap ? { gap: postageTheme.section.gap } : {})
          } : undefined}
        >
          <div
            className={"postage-copy"}
            style={postageTheme?.copy ? {
              ...(postageTheme.copy.backgroundColor ? { backgroundColor: postageTheme.copy.backgroundColor } : {}),
              ...(postageTheme.copy.margin ? { margin: postageTheme.copy.margin } : {}),
              ...(postageTheme.copy.padding ? { padding: postageTheme.copy.padding } : {}),
              ...(postageTheme.copy.width ? { width: postageTheme.copy.width } : {}),
              ...(postageTheme.copy.maxWidth ? { maxWidth: postageTheme.copy.maxWidth } : {})
            } : undefined}
          >
            <p
              className={"eyebrow"}
              style={postageTheme?.eyebrow ? {
                ...(postageTheme.eyebrow.color ? { color: postageTheme.eyebrow.color } : {}),
                ...(postageTheme.eyebrow.backgroundColor ? { backgroundColor: postageTheme.eyebrow.backgroundColor } : {}),
                ...(postageTheme.eyebrow.fontSize ? { fontSize: postageTheme.eyebrow.fontSize } : {}),
                ...(postageTheme.eyebrow.fontWeight ? { fontWeight: postageTheme.eyebrow.fontWeight } : {}),
                ...(postageTheme.eyebrow.fontFamily ? { fontFamily: postageTheme.eyebrow.fontFamily } : {}),
                ...(postageTheme.eyebrow.textAlign ? { textAlign: postageTheme.eyebrow.textAlign } : {}),
                ...(postageTheme.eyebrow.textTransform ? { textTransform: postageTheme.eyebrow.textTransform } : {}),
                ...(postageTheme.eyebrow.letterSpacing ? { letterSpacing: postageTheme.eyebrow.letterSpacing } : {}),
                ...(postageTheme.eyebrow.lineHeight ? { lineHeight: postageTheme.eyebrow.lineHeight } : {}),
                ...(postageTheme.eyebrow.margin ? { margin: postageTheme.eyebrow.margin } : {}),
                ...(postageTheme.eyebrow.padding ? { padding: postageTheme.eyebrow.padding } : {})
              } : undefined}
            >
              {postage.eyebrow}
            </p>
            <h2
              style={postageTheme?.title ? {
                ...(postageTheme.title.color ? { color: postageTheme.title.color } : {}),
                ...(postageTheme.title.backgroundColor ? { backgroundColor: postageTheme.title.backgroundColor } : {}),
                ...(postageTheme.title.fontSize ? { fontSize: postageTheme.title.fontSize } : {}),
                ...(postageTheme.title.fontWeight ? { fontWeight: postageTheme.title.fontWeight } : {}),
                ...(postageTheme.title.fontFamily ? { fontFamily: postageTheme.title.fontFamily } : {}),
                ...(postageTheme.title.textAlign ? { textAlign: postageTheme.title.textAlign } : {}),
                ...(postageTheme.title.textTransform ? { textTransform: postageTheme.title.textTransform } : {}),
                ...(postageTheme.title.letterSpacing ? { letterSpacing: postageTheme.title.letterSpacing } : {}),
                ...(postageTheme.title.lineHeight ? { lineHeight: postageTheme.title.lineHeight } : {}),
                ...(postageTheme.title.margin ? { margin: postageTheme.title.margin } : {}),
                ...(postageTheme.title.padding ? { padding: postageTheme.title.padding } : {})
              } : undefined}
            >
              {postage.title}
            </h2>
            <p
              style={postageTheme?.desc ? {
                ...(postageTheme.desc.color ? { color: postageTheme.desc.color } : {}),
                ...(postageTheme.desc.backgroundColor ? { backgroundColor: postageTheme.desc.backgroundColor } : {}),
                ...(postageTheme.desc.fontSize ? { fontSize: postageTheme.desc.fontSize } : {}),
                ...(postageTheme.desc.fontWeight ? { fontWeight: postageTheme.desc.fontWeight } : {}),
                ...(postageTheme.desc.fontFamily ? { fontFamily: postageTheme.desc.fontFamily } : {}),
                ...(postageTheme.desc.textAlign ? { textAlign: postageTheme.desc.textAlign } : {}),
                ...(postageTheme.desc.textTransform ? { textTransform: postageTheme.desc.textTransform } : {}),
                ...(postageTheme.desc.letterSpacing ? { letterSpacing: postageTheme.desc.letterSpacing } : {}),
                ...(postageTheme.desc.lineHeight ? { lineHeight: postageTheme.desc.lineHeight } : {}),
                ...(postageTheme.desc.margin ? { margin: postageTheme.desc.margin } : {}),
                ...(postageTheme.desc.padding ? { padding: postageTheme.desc.padding } : {})
              } : undefined}
            >
              {postage.desc}
            </p>
          </div>
          <div
            className={"postage-seal original-indeora-stamp"}
            aria-hidden={"true"}
            style={postageTheme?.seal ? {
              ...(postageTheme.seal.backgroundColor ? { backgroundColor: postageTheme.seal.backgroundColor } : {}),
              ...(postageTheme.seal.margin ? { margin: postageTheme.seal.margin } : {}),
              ...(postageTheme.seal.padding ? { padding: postageTheme.seal.padding } : {}),
              ...(postageTheme.seal.border ? { border: postageTheme.seal.border } : {}),
              ...(postageTheme.seal.borderRadius ? { borderRadius: postageTheme.seal.borderRadius } : {}),
              ...(postageTheme.seal.width ? { width: postageTheme.seal.width } : {}),
              ...(postageTheme.seal.height ? { height: postageTheme.seal.height } : {})
            } : undefined}
          ></div>
        </section>
       
        <section
          className="festival-guide-intro section"
          style={guideIntroTheme?.section ? {
            ...(guideIntroTheme.section.backgroundColor ? { backgroundColor: guideIntroTheme.section.backgroundColor } : {}),
            ...(guideIntroTheme.section.margin ? { margin: guideIntroTheme.section.margin } : {}),
            ...(guideIntroTheme.section.padding ? { padding: guideIntroTheme.section.padding } : {}),
            ...(guideIntroTheme.section.border ? { border: guideIntroTheme.section.border } : {}),
            ...(guideIntroTheme.section.borderRadius ? { borderRadius: guideIntroTheme.section.borderRadius } : {}),
            ...(guideIntroTheme.section.width ? { width: guideIntroTheme.section.width } : {}),
            ...(guideIntroTheme.section.height ? { height: guideIntroTheme.section.height } : {}),
            ...(guideIntroTheme.section.gap ? { gap: guideIntroTheme.section.gap } : {})
          } : undefined}
        >
          <div
            className="fgi-container"
            style={guideIntroTheme?.container ? {
              ...(guideIntroTheme.container.backgroundColor ? { backgroundColor: guideIntroTheme.container.backgroundColor } : {}),
              ...(guideIntroTheme.container.margin ? { margin: guideIntroTheme.container.margin } : {}),
              ...(guideIntroTheme.container.padding ? { padding: guideIntroTheme.container.padding } : {}),
              ...(guideIntroTheme.container.width ? { width: guideIntroTheme.container.width } : {}),
              ...(guideIntroTheme.container.maxWidth ? { maxWidth: guideIntroTheme.container.maxWidth } : {})
            } : undefined}
          >
            <p
              className="eyebrow"
              style={guideIntroTheme?.eyebrow ? {
                ...(guideIntroTheme.eyebrow.color ? { color: guideIntroTheme.eyebrow.color } : {}),
                ...(guideIntroTheme.eyebrow.backgroundColor ? { backgroundColor: guideIntroTheme.eyebrow.backgroundColor } : {}),
                ...(guideIntroTheme.eyebrow.fontSize ? { fontSize: guideIntroTheme.eyebrow.fontSize } : {}),
                ...(guideIntroTheme.eyebrow.fontWeight ? { fontWeight: guideIntroTheme.eyebrow.fontWeight } : {}),
                ...(guideIntroTheme.eyebrow.fontFamily ? { fontFamily: guideIntroTheme.eyebrow.fontFamily } : {}),
                ...(guideIntroTheme.eyebrow.textAlign ? { textAlign: guideIntroTheme.eyebrow.textAlign } : {}),
                ...(guideIntroTheme.eyebrow.textTransform ? { textTransform: guideIntroTheme.eyebrow.textTransform } : {}),
                ...(guideIntroTheme.eyebrow.letterSpacing ? { letterSpacing: guideIntroTheme.eyebrow.letterSpacing } : {}),
                ...(guideIntroTheme.eyebrow.lineHeight ? { lineHeight: guideIntroTheme.eyebrow.lineHeight } : {}),
                ...(guideIntroTheme.eyebrow.margin ? { margin: guideIntroTheme.eyebrow.margin } : {}),
                ...(guideIntroTheme.eyebrow.padding ? { padding: guideIntroTheme.eyebrow.padding } : {})
              } : undefined}
            >
              {guideIntro.eyebrow}
            </p>
            <h2
              style={guideIntroTheme?.title ? {
                ...(guideIntroTheme.title.color ? { color: guideIntroTheme.title.color } : {}),
                ...(guideIntroTheme.title.backgroundColor ? { backgroundColor: guideIntroTheme.title.backgroundColor } : {}),
                ...(guideIntroTheme.title.fontSize ? { fontSize: guideIntroTheme.title.fontSize } : {}),
                ...(guideIntroTheme.title.fontWeight ? { fontWeight: guideIntroTheme.title.fontWeight } : {}),
                ...(guideIntroTheme.title.fontFamily ? { fontFamily: guideIntroTheme.title.fontFamily } : {}),
                ...(guideIntroTheme.title.textAlign ? { textAlign: guideIntroTheme.title.textAlign } : {}),
                ...(guideIntroTheme.title.textTransform ? { textTransform: guideIntroTheme.title.textTransform } : {}),
                ...(guideIntroTheme.title.letterSpacing ? { letterSpacing: guideIntroTheme.title.letterSpacing } : {}),
                ...(guideIntroTheme.title.lineHeight ? { lineHeight: guideIntroTheme.title.lineHeight } : {}),
                ...(guideIntroTheme.title.margin ? { margin: guideIntroTheme.title.margin } : {}),
                ...(guideIntroTheme.title.padding ? { padding: guideIntroTheme.title.padding } : {})
              } : undefined}
            >
              {guideIntro.title}
            </h2>
            <p
              className="fgi-description"
              style={guideIntroTheme?.desc ? {
                ...(guideIntroTheme.desc.color ? { color: guideIntroTheme.desc.color } : {}),
                ...(guideIntroTheme.desc.backgroundColor ? { backgroundColor: guideIntroTheme.desc.backgroundColor } : {}),
                ...(guideIntroTheme.desc.fontSize ? { fontSize: guideIntroTheme.desc.fontSize } : {}),
                ...(guideIntroTheme.desc.fontWeight ? { fontWeight: guideIntroTheme.desc.fontWeight } : {}),
                ...(guideIntroTheme.desc.fontFamily ? { fontFamily: guideIntroTheme.desc.fontFamily } : {}),
                ...(guideIntroTheme.desc.textAlign ? { textAlign: guideIntroTheme.desc.textAlign } : {}),
                ...(guideIntroTheme.desc.textTransform ? { textTransform: guideIntroTheme.desc.textTransform } : {}),
                ...(guideIntroTheme.desc.letterSpacing ? { letterSpacing: guideIntroTheme.desc.letterSpacing } : {}),
                ...(guideIntroTheme.desc.lineHeight ? { lineHeight: guideIntroTheme.desc.lineHeight } : {}),
                ...(guideIntroTheme.desc.margin ? { margin: guideIntroTheme.desc.margin } : {}),
                ...(guideIntroTheme.desc.padding ? { padding: guideIntroTheme.desc.padding } : {})
              } : undefined}
            >
              {guideIntro.desc}
            </p>
            
            <div
              className="fgi-facts"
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
              <div
                className="fgi-fact"
                style={guideIntroTheme?.factItem ? {
                  ...(guideIntroTheme.factItem.backgroundColor ? { backgroundColor: guideIntroTheme.factItem.backgroundColor } : {}),
                  ...(guideIntroTheme.factItem.margin ? { margin: guideIntroTheme.factItem.margin } : {}),
                  ...(guideIntroTheme.factItem.padding ? { padding: guideIntroTheme.factItem.padding } : {}),
                  ...(guideIntroTheme.factItem.border ? { border: guideIntroTheme.factItem.border } : {}),
                  ...(guideIntroTheme.factItem.borderRadius ? { borderRadius: guideIntroTheme.factItem.borderRadius } : {})
                } : undefined}
              >
                <span
                  className="fgi-label"
                  style={guideIntroTheme?.factLabel ? {
                    ...(guideIntroTheme.factLabel.color ? { color: guideIntroTheme.factLabel.color } : {}),
                    ...(guideIntroTheme.factLabel.backgroundColor ? { backgroundColor: guideIntroTheme.factLabel.backgroundColor } : {}),
                    ...(guideIntroTheme.factLabel.fontSize ? { fontSize: guideIntroTheme.factLabel.fontSize } : {}),
                    ...(guideIntroTheme.factLabel.fontWeight ? { fontWeight: guideIntroTheme.factLabel.fontWeight } : {}),
                    ...(guideIntroTheme.factLabel.fontFamily ? { fontFamily: guideIntroTheme.factLabel.fontFamily } : {}),
                    ...(guideIntroTheme.factLabel.textAlign ? { textAlign: guideIntroTheme.factLabel.textAlign } : {}),
                    ...(guideIntroTheme.factLabel.textTransform ? { textTransform: guideIntroTheme.factLabel.textTransform } : {}),
                    ...(guideIntroTheme.factLabel.letterSpacing ? { letterSpacing: guideIntroTheme.factLabel.letterSpacing } : {}),
                    ...(guideIntroTheme.factLabel.lineHeight ? { lineHeight: guideIntroTheme.factLabel.lineHeight } : {}),
                    ...(guideIntroTheme.factLabel.margin ? { margin: guideIntroTheme.factLabel.margin } : {}),
                    ...(guideIntroTheme.factLabel.padding ? { padding: guideIntroTheme.factLabel.padding } : {})
                  } : undefined}
                >
                  {guideIntro.fact1_label}
                </span>
                <span
                  className="fgi-value"
                  style={guideIntroTheme?.factValue ? {
                    ...(guideIntroTheme.factValue.color ? { color: guideIntroTheme.factValue.color } : {}),
                    ...(guideIntroTheme.factValue.backgroundColor ? { backgroundColor: guideIntroTheme.factValue.backgroundColor } : {}),
                    ...(guideIntroTheme.factValue.fontSize ? { fontSize: guideIntroTheme.factValue.fontSize } : {}),
                    ...(guideIntroTheme.factValue.fontWeight ? { fontWeight: guideIntroTheme.factValue.fontWeight } : {}),
                    ...(guideIntroTheme.factValue.fontFamily ? { fontFamily: guideIntroTheme.factValue.fontFamily } : {}),
                    ...(guideIntroTheme.factValue.textAlign ? { textAlign: guideIntroTheme.factValue.textAlign } : {}),
                    ...(guideIntroTheme.factValue.textTransform ? { textTransform: guideIntroTheme.factValue.textTransform } : {}),
                    ...(guideIntroTheme.factValue.letterSpacing ? { letterSpacing: guideIntroTheme.factValue.letterSpacing } : {}),
                    ...(guideIntroTheme.factValue.lineHeight ? { lineHeight: guideIntroTheme.factValue.lineHeight } : {}),
                    ...(guideIntroTheme.factValue.margin ? { margin: guideIntroTheme.factValue.margin } : {}),
                    ...(guideIntroTheme.factValue.padding ? { padding: guideIntroTheme.factValue.padding } : {})
                  } : undefined}
                >
                  {guideIntro.fact1_value}
                </span>
              </div>
              <div
                className="fgi-fact"
                style={guideIntroTheme?.factItem ? {
                  ...(guideIntroTheme.factItem.backgroundColor ? { backgroundColor: guideIntroTheme.factItem.backgroundColor } : {}),
                  ...(guideIntroTheme.factItem.margin ? { margin: guideIntroTheme.factItem.margin } : {}),
                  ...(guideIntroTheme.factItem.padding ? { padding: guideIntroTheme.factItem.padding } : {}),
                  ...(guideIntroTheme.factItem.border ? { border: guideIntroTheme.factItem.border } : {}),
                  ...(guideIntroTheme.factItem.borderRadius ? { borderRadius: guideIntroTheme.factItem.borderRadius } : {})
                } : undefined}
              >
                <span
                  className="fgi-label"
                  style={guideIntroTheme?.factLabel ? {
                    ...(guideIntroTheme.factLabel.color ? { color: guideIntroTheme.factLabel.color } : {}),
                    ...(guideIntroTheme.factLabel.backgroundColor ? { backgroundColor: guideIntroTheme.factLabel.backgroundColor } : {}),
                    ...(guideIntroTheme.factLabel.fontSize ? { fontSize: guideIntroTheme.factLabel.fontSize } : {}),
                    ...(guideIntroTheme.factLabel.fontWeight ? { fontWeight: guideIntroTheme.factLabel.fontWeight } : {}),
                    ...(guideIntroTheme.factLabel.fontFamily ? { fontFamily: guideIntroTheme.factLabel.fontFamily } : {}),
                    ...(guideIntroTheme.factLabel.textAlign ? { textAlign: guideIntroTheme.factLabel.textAlign } : {}),
                    ...(guideIntroTheme.factLabel.textTransform ? { textTransform: guideIntroTheme.factLabel.textTransform } : {}),
                    ...(guideIntroTheme.factLabel.letterSpacing ? { letterSpacing: guideIntroTheme.factLabel.letterSpacing } : {}),
                    ...(guideIntroTheme.factLabel.lineHeight ? { lineHeight: guideIntroTheme.factLabel.lineHeight } : {}),
                    ...(guideIntroTheme.factLabel.margin ? { margin: guideIntroTheme.factLabel.margin } : {}),
                    ...(guideIntroTheme.factLabel.padding ? { padding: guideIntroTheme.factLabel.padding } : {})
                  } : undefined}
                >
                  {guideIntro.fact2_label}
                </span>
                <span
                  className="fgi-value"
                  style={guideIntroTheme?.factValue ? {
                    ...(guideIntroTheme.factValue.color ? { color: guideIntroTheme.factValue.color } : {}),
                    ...(guideIntroTheme.factValue.backgroundColor ? { backgroundColor: guideIntroTheme.factValue.backgroundColor } : {}),
                    ...(guideIntroTheme.factValue.fontSize ? { fontSize: guideIntroTheme.factValue.fontSize } : {}),
                    ...(guideIntroTheme.factValue.fontWeight ? { fontWeight: guideIntroTheme.factValue.fontWeight } : {}),
                    ...(guideIntroTheme.factValue.fontFamily ? { fontFamily: guideIntroTheme.factValue.fontFamily } : {}),
                    ...(guideIntroTheme.factValue.textAlign ? { textAlign: guideIntroTheme.factValue.textAlign } : {}),
                    ...(guideIntroTheme.factValue.textTransform ? { textTransform: guideIntroTheme.factValue.textTransform } : {}),
                    ...(guideIntroTheme.factValue.letterSpacing ? { letterSpacing: guideIntroTheme.factValue.letterSpacing } : {}),
                    ...(guideIntroTheme.factValue.lineHeight ? { lineHeight: guideIntroTheme.factValue.lineHeight } : {}),
                    ...(guideIntroTheme.factValue.margin ? { margin: guideIntroTheme.factValue.margin } : {}),
                    ...(guideIntroTheme.factValue.padding ? { padding: guideIntroTheme.factValue.padding } : {})
                  } : undefined}
                >
                  {guideIntro.fact2_value}
                </span>
              </div>
              <div
                className="fgi-fact"
                style={guideIntroTheme?.factItem ? {
                  ...(guideIntroTheme.factItem.backgroundColor ? { backgroundColor: guideIntroTheme.factItem.backgroundColor } : {}),
                  ...(guideIntroTheme.factItem.margin ? { margin: guideIntroTheme.factItem.margin } : {}),
                  ...(guideIntroTheme.factItem.padding ? { padding: guideIntroTheme.factItem.padding } : {}),
                  ...(guideIntroTheme.factItem.border ? { border: guideIntroTheme.factItem.border } : {}),
                  ...(guideIntroTheme.factItem.borderRadius ? { borderRadius: guideIntroTheme.factItem.borderRadius } : {})
                } : undefined}
              >
                <span
                  className="fgi-label"
                  style={guideIntroTheme?.factLabel ? {
                    ...(guideIntroTheme.factLabel.color ? { color: guideIntroTheme.factLabel.color } : {}),
                    ...(guideIntroTheme.factLabel.backgroundColor ? { backgroundColor: guideIntroTheme.factLabel.backgroundColor } : {}),
                    ...(guideIntroTheme.factLabel.fontSize ? { fontSize: guideIntroTheme.factLabel.fontSize } : {}),
                    ...(guideIntroTheme.factLabel.fontWeight ? { fontWeight: guideIntroTheme.factLabel.fontWeight } : {}),
                    ...(guideIntroTheme.factLabel.fontFamily ? { fontFamily: guideIntroTheme.factLabel.fontFamily } : {}),
                    ...(guideIntroTheme.factLabel.textAlign ? { textAlign: guideIntroTheme.factLabel.textAlign } : {}),
                    ...(guideIntroTheme.factLabel.textTransform ? { textTransform: guideIntroTheme.factLabel.textTransform } : {}),
                    ...(guideIntroTheme.factLabel.letterSpacing ? { letterSpacing: guideIntroTheme.factLabel.letterSpacing } : {}),
                    ...(guideIntroTheme.factLabel.lineHeight ? { lineHeight: guideIntroTheme.factLabel.lineHeight } : {}),
                    ...(guideIntroTheme.factLabel.margin ? { margin: guideIntroTheme.factLabel.margin } : {}),
                    ...(guideIntroTheme.factLabel.padding ? { padding: guideIntroTheme.factLabel.padding } : {})
                  } : undefined}
                >
                  {guideIntro.fact3_label}
                </span>
                <span
                  className="fgi-value"
                  style={guideIntroTheme?.factValue ? {
                    ...(guideIntroTheme.factValue.color ? { color: guideIntroTheme.factValue.color } : {}),
                    ...(guideIntroTheme.factValue.backgroundColor ? { backgroundColor: guideIntroTheme.factValue.backgroundColor } : {}),
                    ...(guideIntroTheme.factValue.fontSize ? { fontSize: guideIntroTheme.factValue.fontSize } : {}),
                    ...(guideIntroTheme.factValue.fontWeight ? { fontWeight: guideIntroTheme.factValue.fontWeight } : {}),
                    ...(guideIntroTheme.factValue.fontFamily ? { fontFamily: guideIntroTheme.factValue.fontFamily } : {}),
                    ...(guideIntroTheme.factValue.textAlign ? { textAlign: guideIntroTheme.factValue.textAlign } : {}),
                    ...(guideIntroTheme.factValue.textTransform ? { textTransform: guideIntroTheme.factValue.textTransform } : {}),
                    ...(guideIntroTheme.factValue.letterSpacing ? { letterSpacing: guideIntroTheme.factValue.letterSpacing } : {}),
                    ...(guideIntroTheme.factValue.lineHeight ? { lineHeight: guideIntroTheme.factValue.lineHeight } : {}),
                    ...(guideIntroTheme.factValue.margin ? { margin: guideIntroTheme.factValue.margin } : {}),
                    ...(guideIntroTheme.factValue.padding ? { padding: guideIntroTheme.factValue.padding } : {})
                  } : undefined}
                >
                  {guideIntro.fact3_value}
                </span>
              </div>
            </div>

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
                ...(navTheme.nav.height ? { height: navTheme.nav.height } : {}),
                ...(navTheme.nav.gap ? { gap: navTheme.nav.gap } : {})
              } : undefined}
            >
              <span className="fgi-index-label">DANS CETTE PAGE</span>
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
                    ...(navTheme.link.textAlign ? { textAlign: navTheme.link.textAlign } : {}),
                    ...(navTheme.link.textTransform ? { textTransform: navTheme.link.textTransform } : {}),
                    ...(navTheme.link.letterSpacing ? { letterSpacing: navTheme.link.letterSpacing } : {}),
                    ...(navTheme.link.lineHeight ? { lineHeight: navTheme.link.lineHeight } : {}),
                    ...(navTheme.link.margin ? { margin: navTheme.link.margin } : {}),
                    ...(navTheme.link.padding ? { padding: navTheme.link.padding } : {})
                  } : undefined}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <style>{`
            .journey-facts {
              background-color: #2f3434;
              padding: 40px 5vw;
            }
            .jf-container { 
              max-width: 1200px;
              margin: 0 auto;
              display: grid;
              grid-template-columns: 25% 35% 40%;
              gap: 20px;
            }
            .jf-item {
              display: flex;
              flex-direction: column;
              gap: 8px;
              white-space: nowrap;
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
              .jf-container {
                flex-direction: column;
                gap: 24px;
              }
              .jf-item {
                white-space: normal;
              }
            }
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
         <div className="journey-facts">
          <div>
            <span>PÉRIODE HABITUELLE</span>
            <strong>Février–mars</strong>
          </div>
          <div>
            <span>OÙ VOYAGER</span>
            <strong>Rajasthan & Inde du Nord</strong>
          </div>
          <div>
            <span>À PRÉVOIR</span>
            <strong>Dates à confirmer pour votre année</strong>
          </div>
        </div>

        <section
          className="holi-content-sections"
          style={articlesTheme?.section ? {
            ...(articlesTheme.section.backgroundColor ? { backgroundColor: articlesTheme.section.backgroundColor } : {}),
            ...(articlesTheme.section.margin ? { margin: articlesTheme.section.margin } : {}),
            ...(articlesTheme.section.padding ? { padding: articlesTheme.section.padding } : {}),
            ...(articlesTheme.section.border ? { border: articlesTheme.section.border } : {}),
            ...(articlesTheme.section.borderRadius ? { borderRadius: articlesTheme.section.borderRadius } : {}),
            ...(articlesTheme.section.width ? { width: articlesTheme.section.width } : {})
          } : undefined}
        >
          <div
            className="hc-container"
            style={articlesTheme?.container ? {
              ...(articlesTheme.container.maxWidth ? { maxWidth: articlesTheme.container.maxWidth } : {}),
              ...(articlesTheme.container.margin ? { margin: articlesTheme.container.margin } : {})
            } : undefined}
          >
            <article
              id="origines"
              className="hc-article"
              style={articlesTheme?.article ? {
                ...(articlesTheme.article.padding ? { padding: articlesTheme.article.padding } : {}),
                ...(articlesTheme.article.border ? { border: articlesTheme.article.border } : {}),
                ...(articlesTheme.article.margin ? { margin: articlesTheme.article.margin } : {})
              } : undefined}
            >
              <p
                className="eyebrow"
                style={articlesTheme?.eyebrow ? {
                  ...(articlesTheme.eyebrow.color ? { color: articlesTheme.eyebrow.color } : {}),
                  ...(articlesTheme.eyebrow.fontSize ? { fontSize: articlesTheme.eyebrow.fontSize } : {}),
                  ...(articlesTheme.eyebrow.fontWeight ? { fontWeight: articlesTheme.eyebrow.fontWeight } : {}),
                  ...(articlesTheme.eyebrow.fontFamily ? { fontFamily: articlesTheme.eyebrow.fontFamily } : {}),
                  ...(articlesTheme.eyebrow.letterSpacing ? { letterSpacing: articlesTheme.eyebrow.letterSpacing } : {}),
                  ...(articlesTheme.eyebrow.textTransform ? { textTransform: articlesTheme.eyebrow.textTransform } : {}),
                  ...(articlesTheme.eyebrow.margin ? { margin: articlesTheme.eyebrow.margin } : {})
                } : undefined}
              >
                {articles.origines?.eyebrow || 'HOLI'}
              </p>
              <h2
                style={articlesTheme?.title ? {
                  ...(articlesTheme.title.color ? { color: articlesTheme.title.color } : {}),
                  ...(articlesTheme.title.fontSize ? { fontSize: articlesTheme.title.fontSize } : {}),
                  ...(articlesTheme.title.fontWeight ? { fontWeight: articlesTheme.title.fontWeight } : {}),
                  ...(articlesTheme.title.fontFamily ? { fontFamily: articlesTheme.title.fontFamily } : {}),
                  ...(articlesTheme.title.letterSpacing ? { letterSpacing: articlesTheme.title.letterSpacing } : {}),
                  ...(articlesTheme.title.lineHeight ? { lineHeight: articlesTheme.title.lineHeight } : {}),
                  ...(articlesTheme.title.margin ? { margin: articlesTheme.title.margin } : {})
                } : undefined}
              >
                {articles.origines?.title}
              </h2>
              {articles.origines?.desc1 && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.origines.desc1}
                </p>
              )}
              {articles.origines?.desc2 && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.origines.desc2}
                </p>
              )}
            </article>

            <hr
              className="hc-divider"
              style={articlesTheme?.divider ? {
                ...(articlesTheme.divider.border ? { border: articlesTheme.divider.border } : {}),
                ...(articlesTheme.divider.borderColor ? { borderColor: articlesTheme.divider.borderColor } : {}),
                ...(articlesTheme.divider.margin ? { margin: articlesTheme.divider.margin } : {})
              } : undefined}
            />

            <article
              id="quand"
              className="hc-article"
              style={articlesTheme?.article ? {
                ...(articlesTheme.article.padding ? { padding: articlesTheme.article.padding } : {}),
                ...(articlesTheme.article.border ? { border: articlesTheme.article.border } : {}),
                ...(articlesTheme.article.margin ? { margin: articlesTheme.article.margin } : {})
              } : undefined}
            >
              <p
                className="eyebrow"
                style={articlesTheme?.eyebrow ? {
                  ...(articlesTheme.eyebrow.color ? { color: articlesTheme.eyebrow.color } : {}),
                  ...(articlesTheme.eyebrow.fontSize ? { fontSize: articlesTheme.eyebrow.fontSize } : {}),
                  ...(articlesTheme.eyebrow.fontWeight ? { fontWeight: articlesTheme.eyebrow.fontWeight } : {}),
                  ...(articlesTheme.eyebrow.fontFamily ? { fontFamily: articlesTheme.eyebrow.fontFamily } : {}),
                  ...(articlesTheme.eyebrow.letterSpacing ? { letterSpacing: articlesTheme.eyebrow.letterSpacing } : {}),
                  ...(articlesTheme.eyebrow.textTransform ? { textTransform: articlesTheme.eyebrow.textTransform } : {}),
                  ...(articlesTheme.eyebrow.margin ? { margin: articlesTheme.eyebrow.margin } : {})
                } : undefined}
              >
                {articles.quand?.eyebrow || 'HOLI'}
              </p>
              <h2
                style={articlesTheme?.title ? {
                  ...(articlesTheme.title.color ? { color: articlesTheme.title.color } : {}),
                  ...(articlesTheme.title.fontSize ? { fontSize: articlesTheme.title.fontSize } : {}),
                  ...(articlesTheme.title.fontWeight ? { fontWeight: articlesTheme.title.fontWeight } : {}),
                  ...(articlesTheme.title.fontFamily ? { fontFamily: articlesTheme.title.fontFamily } : {}),
                  ...(articlesTheme.title.letterSpacing ? { letterSpacing: articlesTheme.title.letterSpacing } : {}),
                  ...(articlesTheme.title.lineHeight ? { lineHeight: articlesTheme.title.lineHeight } : {}),
                  ...(articlesTheme.title.margin ? { margin: articlesTheme.title.margin } : {})
                } : undefined}
              >
                {articles.quand?.title}
              </h2>
              {articles.quand?.desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.quand.desc}
                </p>
              )}
            </article>

            <hr
              className="hc-divider"
              style={articlesTheme?.divider ? {
                ...(articlesTheme.divider.border ? { border: articlesTheme.divider.border } : {}),
                ...(articlesTheme.divider.borderColor ? { borderColor: articlesTheme.divider.borderColor } : {}),
                ...(articlesTheme.divider.margin ? { margin: articlesTheme.divider.margin } : {})
              } : undefined}
            />

            <article
              id="traditions"
              className="hc-article"
              style={articlesTheme?.article ? {
                ...(articlesTheme.article.padding ? { padding: articlesTheme.article.padding } : {}),
                ...(articlesTheme.article.border ? { border: articlesTheme.article.border } : {}),
                ...(articlesTheme.article.margin ? { margin: articlesTheme.article.margin } : {})
              } : undefined}
            >
              <p
                className="eyebrow"
                style={articlesTheme?.eyebrow ? {
                  ...(articlesTheme.eyebrow.color ? { color: articlesTheme.eyebrow.color } : {}),
                  ...(articlesTheme.eyebrow.fontSize ? { fontSize: articlesTheme.eyebrow.fontSize } : {}),
                  ...(articlesTheme.eyebrow.fontWeight ? { fontWeight: articlesTheme.eyebrow.fontWeight } : {}),
                  ...(articlesTheme.eyebrow.fontFamily ? { fontFamily: articlesTheme.eyebrow.fontFamily } : {}),
                  ...(articlesTheme.eyebrow.letterSpacing ? { letterSpacing: articlesTheme.eyebrow.letterSpacing } : {}),
                  ...(articlesTheme.eyebrow.textTransform ? { textTransform: articlesTheme.eyebrow.textTransform } : {}),
                  ...(articlesTheme.eyebrow.margin ? { margin: articlesTheme.eyebrow.margin } : {})
                } : undefined}
              >
                {articles.traditions?.eyebrow || 'HOLI'}
              </p>
              <h2
                style={articlesTheme?.title ? {
                  ...(articlesTheme.title.color ? { color: articlesTheme.title.color } : {}),
                  ...(articlesTheme.title.fontSize ? { fontSize: articlesTheme.title.fontSize } : {}),
                  ...(articlesTheme.title.fontWeight ? { fontWeight: articlesTheme.title.fontWeight } : {}),
                  ...(articlesTheme.title.fontFamily ? { fontFamily: articlesTheme.title.fontFamily } : {}),
                  ...(articlesTheme.title.letterSpacing ? { letterSpacing: articlesTheme.title.letterSpacing } : {}),
                  ...(articlesTheme.title.lineHeight ? { lineHeight: articlesTheme.title.lineHeight } : {}),
                  ...(articlesTheme.title.margin ? { margin: articlesTheme.title.margin } : {})
                } : undefined}
              >
                {articles.traditions?.title}
              </h2>
              <figure
                className="hc-figure"
                style={articlesTheme?.figure ? {
                  ...(articlesTheme.figure.margin ? { margin: articlesTheme.figure.margin } : {})
                } : undefined}
              >
                <img
                  src={articles.traditions?.image || "/holi-opt-960.webp"}
                  alt={articles.traditions?.imageAlt || "Holi : une célébration de couleurs et de rencontres"}
                  loading="lazy"
                  style={articlesTheme?.image ? {
                    ...(articlesTheme.image.width ? { width: articlesTheme.image.width } : {}),
                    ...(articlesTheme.image.height ? { height: articlesTheme.image.height } : {}),
                    ...(articlesTheme.image.borderRadius ? { borderRadius: articlesTheme.image.borderRadius } : {})
                  } : undefined}
                />
                <figcaption
                  style={articlesTheme?.caption ? {
                    ...(articlesTheme.caption.color ? { color: articlesTheme.caption.color } : {}),
                    ...(articlesTheme.caption.fontSize ? { fontSize: articlesTheme.caption.fontSize } : {}),
                    ...(articlesTheme.caption.lineHeight ? { lineHeight: articlesTheme.caption.lineHeight } : {})
                  } : undefined}
                >
                  {articles.traditions?.captionText || "Holi : une célébration de couleurs et de rencontres."}{" "}
                  {articles.traditions?.authorName && (
                    <>
                      <a href={articles.traditions?.authorLink || "#"}>{articles.traditions.authorName}</a>
                      {" · "}
                    </>
                  )}
                  {articles.traditions?.licenseName && (
                    <>
                      <a href={articles.traditions?.licenseLink || "#"}>{articles.traditions.licenseName}</a>
                      {" · "}
                    </>
                  )}
                  {articles.traditions?.captionNote || "WebP, sans recadrage."}
                </figcaption>
              </figure>
              {articles.traditions?.desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.traditions.desc}
                </p>
              )}
            </article>

            <hr
              className="hc-divider"
              style={articlesTheme?.divider ? {
                ...(articlesTheme.divider.border ? { border: articlesTheme.divider.border } : {}),
                ...(articlesTheme.divider.borderColor ? { borderColor: articlesTheme.divider.borderColor } : {}),
                ...(articlesTheme.divider.margin ? { margin: articlesTheme.divider.margin } : {})
              } : undefined}
            />

            <article
              id="importance"
              className="hc-article"
              style={articlesTheme?.article ? {
                ...(articlesTheme.article.padding ? { padding: articlesTheme.article.padding } : {}),
                ...(articlesTheme.article.border ? { border: articlesTheme.article.border } : {}),
                ...(articlesTheme.article.margin ? { margin: articlesTheme.article.margin } : {})
              } : undefined}
            >
              <p
                className="eyebrow"
                style={articlesTheme?.eyebrow ? {
                  ...(articlesTheme.eyebrow.color ? { color: articlesTheme.eyebrow.color } : {}),
                  ...(articlesTheme.eyebrow.fontSize ? { fontSize: articlesTheme.eyebrow.fontSize } : {}),
                  ...(articlesTheme.eyebrow.fontWeight ? { fontWeight: articlesTheme.eyebrow.fontWeight } : {}),
                  ...(articlesTheme.eyebrow.fontFamily ? { fontFamily: articlesTheme.eyebrow.fontFamily } : {}),
                  ...(articlesTheme.eyebrow.letterSpacing ? { letterSpacing: articlesTheme.eyebrow.letterSpacing } : {}),
                  ...(articlesTheme.eyebrow.textTransform ? { textTransform: articlesTheme.eyebrow.textTransform } : {}),
                  ...(articlesTheme.eyebrow.margin ? { margin: articlesTheme.eyebrow.margin } : {})
                } : undefined}
              >
                {articles.importance?.eyebrow || 'HOLI'}
              </p>
              <h2
                style={articlesTheme?.title ? {
                  ...(articlesTheme.title.color ? { color: articlesTheme.title.color } : {}),
                  ...(articlesTheme.title.fontSize ? { fontSize: articlesTheme.title.fontSize } : {}),
                  ...(articlesTheme.title.fontWeight ? { fontWeight: articlesTheme.title.fontWeight } : {}),
                  ...(articlesTheme.title.fontFamily ? { fontFamily: articlesTheme.title.fontFamily } : {}),
                  ...(articlesTheme.title.letterSpacing ? { letterSpacing: articlesTheme.title.letterSpacing } : {}),
                  ...(articlesTheme.title.lineHeight ? { lineHeight: articlesTheme.title.lineHeight } : {}),
                  ...(articlesTheme.title.margin ? { margin: articlesTheme.title.margin } : {})
                } : undefined}
              >
                {articles.importance?.title}
              </h2>
              {articles.importance?.desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.importance.desc}
                </p>
              )}
            </article>

            <hr
              className="hc-divider"
              style={articlesTheme?.divider ? {
                ...(articlesTheme.divider.border ? { border: articlesTheme.divider.border } : {}),
                ...(articlesTheme.divider.borderColor ? { borderColor: articlesTheme.divider.borderColor } : {}),
                ...(articlesTheme.divider.margin ? { margin: articlesTheme.divider.margin } : {})
              } : undefined}
            />

            <article
              id="saveurs"
              className="hc-article"
              style={articlesTheme?.article ? {
                ...(articlesTheme.article.padding ? { padding: articlesTheme.article.padding } : {}),
                ...(articlesTheme.article.border ? { border: articlesTheme.article.border } : {}),
                ...(articlesTheme.article.margin ? { margin: articlesTheme.article.margin } : {})
              } : undefined}
            >
              <p
                className="eyebrow"
                style={articlesTheme?.eyebrow ? {
                  ...(articlesTheme.eyebrow.color ? { color: articlesTheme.eyebrow.color } : {}),
                  ...(articlesTheme.eyebrow.fontSize ? { fontSize: articlesTheme.eyebrow.fontSize } : {}),
                  ...(articlesTheme.eyebrow.fontWeight ? { fontWeight: articlesTheme.eyebrow.fontWeight } : {}),
                  ...(articlesTheme.eyebrow.fontFamily ? { fontFamily: articlesTheme.eyebrow.fontFamily } : {}),
                  ...(articlesTheme.eyebrow.letterSpacing ? { letterSpacing: articlesTheme.eyebrow.letterSpacing } : {}),
                  ...(articlesTheme.eyebrow.textTransform ? { textTransform: articlesTheme.eyebrow.textTransform } : {}),
                  ...(articlesTheme.eyebrow.margin ? { margin: articlesTheme.eyebrow.margin } : {})
                } : undefined}
              >
                {articles.saveurs?.eyebrow || 'HOLI'}
              </p>
              <h2
                style={articlesTheme?.title ? {
                  ...(articlesTheme.title.color ? { color: articlesTheme.title.color } : {}),
                  ...(articlesTheme.title.fontSize ? { fontSize: articlesTheme.title.fontSize } : {}),
                  ...(articlesTheme.title.fontWeight ? { fontWeight: articlesTheme.title.fontWeight } : {}),
                  ...(articlesTheme.title.fontFamily ? { fontFamily: articlesTheme.title.fontFamily } : {}),
                  ...(articlesTheme.title.letterSpacing ? { letterSpacing: articlesTheme.title.letterSpacing } : {}),
                  ...(articlesTheme.title.lineHeight ? { lineHeight: articlesTheme.title.lineHeight } : {}),
                  ...(articlesTheme.title.margin ? { margin: articlesTheme.title.margin } : {})
                } : undefined}
              >
                {articles.saveurs?.title}
              </h2>
              {articles.saveurs?.desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.saveurs.desc}
                </p>
              )}
            </article>

            <hr
              className="hc-divider"
              style={articlesTheme?.divider ? {
                ...(articlesTheme.divider.border ? { border: articlesTheme.divider.border } : {}),
                ...(articlesTheme.divider.borderColor ? { borderColor: articlesTheme.divider.borderColor } : {}),
                ...(articlesTheme.divider.margin ? { margin: articlesTheme.divider.margin } : {})
              } : undefined}
            />

            <article
              id="le-deroulement"
              className="hc-article"
              style={articlesTheme?.article ? {
                ...(articlesTheme.article.padding ? { padding: articlesTheme.article.padding } : {}),
                ...(articlesTheme.article.border ? { border: articlesTheme.article.border } : {}),
                ...(articlesTheme.article.margin ? { margin: articlesTheme.article.margin } : {})
              } : undefined}
            >
              <p
                className="eyebrow"
                style={articlesTheme?.eyebrow ? {
                  ...(articlesTheme.eyebrow.color ? { color: articlesTheme.eyebrow.color } : {}),
                  ...(articlesTheme.eyebrow.fontSize ? { fontSize: articlesTheme.eyebrow.fontSize } : {}),
                  ...(articlesTheme.eyebrow.fontWeight ? { fontWeight: articlesTheme.eyebrow.fontWeight } : {}),
                  ...(articlesTheme.eyebrow.fontFamily ? { fontFamily: articlesTheme.eyebrow.fontFamily } : {}),
                  ...(articlesTheme.eyebrow.letterSpacing ? { letterSpacing: articlesTheme.eyebrow.letterSpacing } : {}),
                  ...(articlesTheme.eyebrow.textTransform ? { textTransform: articlesTheme.eyebrow.textTransform } : {}),
                  ...(articlesTheme.eyebrow.margin ? { margin: articlesTheme.eyebrow.margin } : {})
                } : undefined}
              >
                {articles.deroulement?.eyebrow || 'HOLI'}
              </p>
              <h2
                style={articlesTheme?.title ? {
                  ...(articlesTheme.title.color ? { color: articlesTheme.title.color } : {}),
                  ...(articlesTheme.title.fontSize ? { fontSize: articlesTheme.title.fontSize } : {}),
                  ...(articlesTheme.title.fontWeight ? { fontWeight: articlesTheme.title.fontWeight } : {}),
                  ...(articlesTheme.title.fontFamily ? { fontFamily: articlesTheme.title.fontFamily } : {}),
                  ...(articlesTheme.title.letterSpacing ? { letterSpacing: articlesTheme.title.letterSpacing } : {}),
                  ...(articlesTheme.title.lineHeight ? { lineHeight: articlesTheme.title.lineHeight } : {}),
                  ...(articlesTheme.title.margin ? { margin: articlesTheme.title.margin } : {})
                } : undefined}
              >
                {articles.deroulement?.title}
              </h2>
              {articles.deroulement?.sub1_title && (
                <p
                  className="hc-subtitle"
                  style={articlesTheme?.subtitle ? {
                    ...(articlesTheme.subtitle.color ? { color: articlesTheme.subtitle.color } : {}),
                    ...(articlesTheme.subtitle.fontSize ? { fontSize: articlesTheme.subtitle.fontSize } : {}),
                    ...(articlesTheme.subtitle.fontWeight ? { fontWeight: articlesTheme.subtitle.fontWeight } : {}),
                    ...(articlesTheme.subtitle.fontFamily ? { fontFamily: articlesTheme.subtitle.fontFamily } : {}),
                    ...(articlesTheme.subtitle.margin ? { margin: articlesTheme.subtitle.margin } : {})
                  } : undefined}
                >
                  {articles.deroulement.sub1_title}
                </p>
              )}
              {articles.deroulement?.sub1_desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.deroulement.sub1_desc}
                </p>
              )}
              {articles.deroulement?.sub2_title && (
                <p
                  className="hc-subtitle"
                  style={articlesTheme?.subtitle ? {
                    ...(articlesTheme.subtitle.color ? { color: articlesTheme.subtitle.color } : {}),
                    ...(articlesTheme.subtitle.fontSize ? { fontSize: articlesTheme.subtitle.fontSize } : {}),
                    ...(articlesTheme.subtitle.fontWeight ? { fontWeight: articlesTheme.subtitle.fontWeight } : {}),
                    ...(articlesTheme.subtitle.fontFamily ? { fontFamily: articlesTheme.subtitle.fontFamily } : {}),
                    ...(articlesTheme.subtitle.margin ? { margin: articlesTheme.subtitle.margin } : {})
                  } : undefined}
                >
                  {articles.deroulement.sub2_title}
                </p>
              )}
              {articles.deroulement?.sub2_desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.deroulement.sub2_desc}
                </p>
              )}
              {articles.deroulement?.sub3_title && (
                <p
                  className="hc-subtitle"
                  style={articlesTheme?.subtitle ? {
                    ...(articlesTheme.subtitle.color ? { color: articlesTheme.subtitle.color } : {}),
                    ...(articlesTheme.subtitle.fontSize ? { fontSize: articlesTheme.subtitle.fontSize } : {}),
                    ...(articlesTheme.subtitle.fontWeight ? { fontWeight: articlesTheme.subtitle.fontWeight } : {}),
                    ...(articlesTheme.subtitle.fontFamily ? { fontFamily: articlesTheme.subtitle.fontFamily } : {}),
                    ...(articlesTheme.subtitle.margin ? { margin: articlesTheme.subtitle.margin } : {})
                  } : undefined}
                >
                  {articles.deroulement.sub3_title}
                </p>
              )}
              {articles.deroulement?.sub3_desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.deroulement.sub3_desc}
                </p>
              )}
            </article>

            <hr
              className="hc-divider"
              style={articlesTheme?.divider ? {
                ...(articlesTheme.divider.border ? { border: articlesTheme.divider.border } : {}),
                ...(articlesTheme.divider.borderColor ? { borderColor: articlesTheme.divider.borderColor } : {}),
                ...(articlesTheme.divider.margin ? { margin: articlesTheme.divider.margin } : {})
              } : undefined}
            />

            <article
              id="les-lieux"
              className="hc-article"
              style={articlesTheme?.article ? {
                ...(articlesTheme.article.padding ? { padding: articlesTheme.article.padding } : {}),
                ...(articlesTheme.article.border ? { border: articlesTheme.article.border } : {}),
                ...(articlesTheme.article.margin ? { margin: articlesTheme.article.margin } : {})
              } : undefined}
            >
              <p
                className="eyebrow"
                style={articlesTheme?.eyebrow ? {
                  ...(articlesTheme.eyebrow.color ? { color: articlesTheme.eyebrow.color } : {}),
                  ...(articlesTheme.eyebrow.fontSize ? { fontSize: articlesTheme.eyebrow.fontSize } : {}),
                  ...(articlesTheme.eyebrow.fontWeight ? { fontWeight: articlesTheme.eyebrow.fontWeight } : {}),
                  ...(articlesTheme.eyebrow.fontFamily ? { fontFamily: articlesTheme.eyebrow.fontFamily } : {}),
                  ...(articlesTheme.eyebrow.letterSpacing ? { letterSpacing: articlesTheme.eyebrow.letterSpacing } : {}),
                  ...(articlesTheme.eyebrow.textTransform ? { textTransform: articlesTheme.eyebrow.textTransform } : {}),
                  ...(articlesTheme.eyebrow.margin ? { margin: articlesTheme.eyebrow.margin } : {})
                } : undefined}
              >
                {articles.lieux?.eyebrow || 'HOLI'}
              </p>
              <h2
                style={articlesTheme?.title ? {
                  ...(articlesTheme.title.color ? { color: articlesTheme.title.color } : {}),
                  ...(articlesTheme.title.fontSize ? { fontSize: articlesTheme.title.fontSize } : {}),
                  ...(articlesTheme.title.fontWeight ? { fontWeight: articlesTheme.title.fontWeight } : {}),
                  ...(articlesTheme.title.fontFamily ? { fontFamily: articlesTheme.title.fontFamily } : {}),
                  ...(articlesTheme.title.letterSpacing ? { letterSpacing: articlesTheme.title.letterSpacing } : {}),
                  ...(articlesTheme.title.lineHeight ? { lineHeight: articlesTheme.title.lineHeight } : {}),
                  ...(articlesTheme.title.margin ? { margin: articlesTheme.title.margin } : {})
                } : undefined}
              >
                {articles.lieux?.title}
              </h2>
              {articles.lieux?.sub1_title && (
                <p
                  className="hc-subtitle"
                  style={articlesTheme?.subtitle ? {
                    ...(articlesTheme.subtitle.color ? { color: articlesTheme.subtitle.color } : {}),
                    ...(articlesTheme.subtitle.fontSize ? { fontSize: articlesTheme.subtitle.fontSize } : {}),
                    ...(articlesTheme.subtitle.fontWeight ? { fontWeight: articlesTheme.subtitle.fontWeight } : {}),
                    ...(articlesTheme.subtitle.fontFamily ? { fontFamily: articlesTheme.subtitle.fontFamily } : {}),
                    ...(articlesTheme.subtitle.margin ? { margin: articlesTheme.subtitle.margin } : {})
                  } : undefined}
                >
                  {articles.lieux.sub1_title}
                </p>
              )}
              {articles.lieux?.sub1_desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.lieux.sub1_desc}
                </p>
              )}
              {articles.lieux?.sub2_title && (
                <p
                  className="hc-subtitle"
                  style={articlesTheme?.subtitle ? {
                    ...(articlesTheme.subtitle.color ? { color: articlesTheme.subtitle.color } : {}),
                    ...(articlesTheme.subtitle.fontSize ? { fontSize: articlesTheme.subtitle.fontSize } : {}),
                    ...(articlesTheme.subtitle.fontWeight ? { fontWeight: articlesTheme.subtitle.fontWeight } : {}),
                    ...(articlesTheme.subtitle.fontFamily ? { fontFamily: articlesTheme.subtitle.fontFamily } : {}),
                    ...(articlesTheme.subtitle.margin ? { margin: articlesTheme.subtitle.margin } : {})
                  } : undefined}
                >
                  {articles.lieux.sub2_title}
                </p>
              )}
              {articles.lieux?.sub2_desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.lieux.sub2_desc}
                </p>
              )}
            </article>

            <hr
              className="hc-divider"
              style={articlesTheme?.divider ? {
                ...(articlesTheme.divider.border ? { border: articlesTheme.divider.border } : {}),
                ...(articlesTheme.divider.borderColor ? { borderColor: articlesTheme.divider.borderColor } : {}),
                ...(articlesTheme.divider.margin ? { margin: articlesTheme.divider.margin } : {})
              } : undefined}
            />

            <article
              id="reperes-pratiques"
              className="hc-article"
              style={articlesTheme?.article ? {
                ...(articlesTheme.article.padding ? { padding: articlesTheme.article.padding } : {}),
                ...(articlesTheme.article.border ? { border: articlesTheme.article.border } : {}),
                ...(articlesTheme.article.margin ? { margin: articlesTheme.article.margin } : {})
              } : undefined}
            >
              <p
                className="eyebrow"
                style={articlesTheme?.eyebrow ? {
                  ...(articlesTheme.eyebrow.color ? { color: articlesTheme.eyebrow.color } : {}),
                  ...(articlesTheme.eyebrow.fontSize ? { fontSize: articlesTheme.eyebrow.fontSize } : {}),
                  ...(articlesTheme.eyebrow.fontWeight ? { fontWeight: articlesTheme.eyebrow.fontWeight } : {}),
                  ...(articlesTheme.eyebrow.fontFamily ? { fontFamily: articlesTheme.eyebrow.fontFamily } : {}),
                  ...(articlesTheme.eyebrow.letterSpacing ? { letterSpacing: articlesTheme.eyebrow.letterSpacing } : {}),
                  ...(articlesTheme.eyebrow.textTransform ? { textTransform: articlesTheme.eyebrow.textTransform } : {}),
                  ...(articlesTheme.eyebrow.margin ? { margin: articlesTheme.eyebrow.margin } : {})
                } : undefined}
              >
                {articles.reperes?.eyebrow || 'HOLI'}
              </p>
              <h2
                style={articlesTheme?.title ? {
                  ...(articlesTheme.title.color ? { color: articlesTheme.title.color } : {}),
                  ...(articlesTheme.title.fontSize ? { fontSize: articlesTheme.title.fontSize } : {}),
                  ...(articlesTheme.title.fontWeight ? { fontWeight: articlesTheme.title.fontWeight } : {}),
                  ...(articlesTheme.title.fontFamily ? { fontFamily: articlesTheme.title.fontFamily } : {}),
                  ...(articlesTheme.title.letterSpacing ? { letterSpacing: articlesTheme.title.letterSpacing } : {}),
                  ...(articlesTheme.title.lineHeight ? { lineHeight: articlesTheme.title.lineHeight } : {}),
                  ...(articlesTheme.title.margin ? { margin: articlesTheme.title.margin } : {})
                } : undefined}
              >
                {articles.reperes?.title}
              </h2>
              {articles.reperes?.sub1_title && (
                <p
                  className="hc-subtitle"
                  style={articlesTheme?.subtitle ? {
                    ...(articlesTheme.subtitle.color ? { color: articlesTheme.subtitle.color } : {}),
                    ...(articlesTheme.subtitle.fontSize ? { fontSize: articlesTheme.subtitle.fontSize } : {}),
                    ...(articlesTheme.subtitle.fontWeight ? { fontWeight: articlesTheme.subtitle.fontWeight } : {}),
                    ...(articlesTheme.subtitle.fontFamily ? { fontFamily: articlesTheme.subtitle.fontFamily } : {}),
                    ...(articlesTheme.subtitle.margin ? { margin: articlesTheme.subtitle.margin } : {})
                  } : undefined}
                >
                  {articles.reperes.sub1_title}
                </p>
              )}
              {articles.reperes?.sub1_desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.reperes.sub1_desc}
                </p>
              )}
              {articles.reperes?.sub2_title && (
                <p
                  className="hc-subtitle"
                  style={articlesTheme?.subtitle ? {
                    ...(articlesTheme.subtitle.color ? { color: articlesTheme.subtitle.color } : {}),
                    ...(articlesTheme.subtitle.fontSize ? { fontSize: articlesTheme.subtitle.fontSize } : {}),
                    ...(articlesTheme.subtitle.fontWeight ? { fontWeight: articlesTheme.subtitle.fontWeight } : {}),
                    ...(articlesTheme.subtitle.fontFamily ? { fontFamily: articlesTheme.subtitle.fontFamily } : {}),
                    ...(articlesTheme.subtitle.margin ? { margin: articlesTheme.subtitle.margin } : {})
                  } : undefined}
                >
                  {articles.reperes.sub2_title}
                </p>
              )}
              {articles.reperes?.sub2_desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.reperes.sub2_desc}
                </p>
              )}
            </article>

            <hr
              className="hc-divider"
              style={articlesTheme?.divider ? {
                ...(articlesTheme.divider.border ? { border: articlesTheme.divider.border } : {}),
                ...(articlesTheme.divider.borderColor ? { borderColor: articlesTheme.divider.borderColor } : {}),
                ...(articlesTheme.divider.margin ? { margin: articlesTheme.divider.margin } : {})
              } : undefined}
            />

            <article
              id="votre-visite"
              className="hc-article"
              style={articlesTheme?.article ? {
                ...(articlesTheme.article.padding ? { padding: articlesTheme.article.padding } : {}),
                ...(articlesTheme.article.border ? { border: articlesTheme.article.border } : {}),
                ...(articlesTheme.article.margin ? { margin: articlesTheme.article.margin } : {})
              } : undefined}
            >
              <p
                className="eyebrow"
                style={articlesTheme?.eyebrow ? {
                  ...(articlesTheme.eyebrow.color ? { color: articlesTheme.eyebrow.color } : {}),
                  ...(articlesTheme.eyebrow.fontSize ? { fontSize: articlesTheme.eyebrow.fontSize } : {}),
                  ...(articlesTheme.eyebrow.fontWeight ? { fontWeight: articlesTheme.eyebrow.fontWeight } : {}),
                  ...(articlesTheme.eyebrow.fontFamily ? { fontFamily: articlesTheme.eyebrow.fontFamily } : {}),
                  ...(articlesTheme.eyebrow.letterSpacing ? { letterSpacing: articlesTheme.eyebrow.letterSpacing } : {}),
                  ...(articlesTheme.eyebrow.textTransform ? { textTransform: articlesTheme.eyebrow.textTransform } : {}),
                  ...(articlesTheme.eyebrow.margin ? { margin: articlesTheme.eyebrow.margin } : {})
                } : undefined}
              >
                {articles.visite?.eyebrow || 'HOLI'}
              </p>
              <h2
                style={articlesTheme?.title ? {
                  ...(articlesTheme.title.color ? { color: articlesTheme.title.color } : {}),
                  ...(articlesTheme.title.fontSize ? { fontSize: articlesTheme.title.fontSize } : {}),
                  ...(articlesTheme.title.fontWeight ? { fontWeight: articlesTheme.title.fontWeight } : {}),
                  ...(articlesTheme.title.fontFamily ? { fontFamily: articlesTheme.title.fontFamily } : {}),
                  ...(articlesTheme.title.letterSpacing ? { letterSpacing: articlesTheme.title.letterSpacing } : {}),
                  ...(articlesTheme.title.lineHeight ? { lineHeight: articlesTheme.title.lineHeight } : {}),
                  ...(articlesTheme.title.margin ? { margin: articlesTheme.title.margin } : {})
                } : undefined}
              >
                {articles.visite?.title}
              </h2>
              {articles.visite?.desc1 && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.visite.desc1}
                </p>
              )}
              {articles.visite?.desc2 && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.visite.desc2}
                </p>
              )}
            </article>

            <hr
              className="hc-divider"
              style={articlesTheme?.divider ? {
                ...(articlesTheme.divider.border ? { border: articlesTheme.divider.border } : {}),
                ...(articlesTheme.divider.borderColor ? { borderColor: articlesTheme.divider.borderColor } : {}),
                ...(articlesTheme.divider.margin ? { margin: articlesTheme.divider.margin } : {})
              } : undefined}
            />

            <article
              id="sources-officielles"
              className="hc-article"
              style={articlesTheme?.article ? {
                ...(articlesTheme.article.padding ? { padding: articlesTheme.article.padding } : {}),
                ...(articlesTheme.article.border ? { border: articlesTheme.article.border } : {}),
                ...(articlesTheme.article.margin ? { margin: articlesTheme.article.margin } : {})
              } : undefined}
            >
              <p
                className="eyebrow"
                style={articlesTheme?.eyebrow ? {
                  ...(articlesTheme.eyebrow.color ? { color: articlesTheme.eyebrow.color } : {}),
                  ...(articlesTheme.eyebrow.fontSize ? { fontSize: articlesTheme.eyebrow.fontSize } : {}),
                  ...(articlesTheme.eyebrow.fontWeight ? { fontWeight: articlesTheme.eyebrow.fontWeight } : {}),
                  ...(articlesTheme.eyebrow.fontFamily ? { fontFamily: articlesTheme.eyebrow.fontFamily } : {}),
                  ...(articlesTheme.eyebrow.letterSpacing ? { letterSpacing: articlesTheme.eyebrow.letterSpacing } : {}),
                  ...(articlesTheme.eyebrow.textTransform ? { textTransform: articlesTheme.eyebrow.textTransform } : {}),
                  ...(articlesTheme.eyebrow.margin ? { margin: articlesTheme.eyebrow.margin } : {})
                } : undefined}
              >
                {articles.sources?.eyebrow || 'POUR ALLER PLUS LOIN'}
              </p>
              <h2
                style={articlesTheme?.title ? {
                  ...(articlesTheme.title.color ? { color: articlesTheme.title.color } : {}),
                  ...(articlesTheme.title.fontSize ? { fontSize: articlesTheme.title.fontSize } : {}),
                  ...(articlesTheme.title.fontWeight ? { fontWeight: articlesTheme.title.fontWeight } : {}),
                  ...(articlesTheme.title.fontFamily ? { fontFamily: articlesTheme.title.fontFamily } : {}),
                  ...(articlesTheme.title.letterSpacing ? { letterSpacing: articlesTheme.title.letterSpacing } : {}),
                  ...(articlesTheme.title.lineHeight ? { lineHeight: articlesTheme.title.lineHeight } : {}),
                  ...(articlesTheme.title.margin ? { margin: articlesTheme.title.margin } : {})
                } : undefined}
              >
                {articles.sources?.title}
              </h2>
              {articles.sources?.desc && (
                <p
                  style={articlesTheme?.desc ? {
                    ...(articlesTheme.desc.color ? { color: articlesTheme.desc.color } : {}),
                    ...(articlesTheme.desc.fontSize ? { fontSize: articlesTheme.desc.fontSize } : {}),
                    ...(articlesTheme.desc.lineHeight ? { lineHeight: articlesTheme.desc.lineHeight } : {}),
                    ...(articlesTheme.desc.fontFamily ? { fontFamily: articlesTheme.desc.fontFamily } : {}),
                    ...(articlesTheme.desc.margin ? { margin: articlesTheme.desc.margin } : {})
                  } : undefined}
                >
                  {articles.sources.desc}
                </p>
              )}
              <ul
                className="hc-links"
                style={articlesTheme?.linksList ? {
                  ...(articlesTheme.linksList.margin ? { margin: articlesTheme.linksList.margin } : {}),
                  ...(articlesTheme.linksList.borderTop ? { borderTop: articlesTheme.linksList.borderTop } : {})
                } : undefined}
              >
                {articles.sources?.link1_label && (
                  <li>
                    <a
                      href={articles.sources?.link1_url || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={articlesTheme?.link ? {
                        ...(articlesTheme.link.color ? { color: articlesTheme.link.color } : {}),
                        ...(articlesTheme.link.fontSize ? { fontSize: articlesTheme.link.fontSize } : {}),
                        ...(articlesTheme.link.fontFamily ? { fontFamily: articlesTheme.link.fontFamily } : {}),
                        ...(articlesTheme.link.padding ? { padding: articlesTheme.link.padding } : {})
                      } : undefined}
                    >
                      {articles.sources.link1_label}
                    </a>
                  </li>
                )}
                {articles.sources?.link2_label && (
                  <li>
                    <a
                      href={articles.sources?.link2_url || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={articlesTheme?.link ? {
                        ...(articlesTheme.link.color ? { color: articlesTheme.link.color } : {}),
                        ...(articlesTheme.link.fontSize ? { fontSize: articlesTheme.link.fontSize } : {}),
                        ...(articlesTheme.link.fontFamily ? { fontFamily: articlesTheme.link.fontFamily } : {}),
                        ...(articlesTheme.link.padding ? { padding: articlesTheme.link.padding } : {})
                      } : undefined}
                    >
                      {articles.sources.link2_label}
                    </a>
                  </li>
                )}
              </ul>
            </article>
          </div>
          <style>{`
            .holi-content-sections {
              background-color: #fff;
              padding: 20px 5vw 0;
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
            @media (max-width: 900px) {
              .hc-article h2 {
                font-size: 34px;
              }
            }
          `}</style>
        </section>

        <section
          className="voyage-section"
          style={voyageTheme?.section ? {
            ...(voyageTheme.section.backgroundColor ? { backgroundColor: voyageTheme.section.backgroundColor } : {}),
            ...(voyageTheme.section.margin ? { margin: voyageTheme.section.margin } : {}),
            ...(voyageTheme.section.padding ? { padding: voyageTheme.section.padding } : {}),
            ...(voyageTheme.section.border ? { border: voyageTheme.section.border } : {}),
            ...(voyageTheme.section.borderRadius ? { borderRadius: voyageTheme.section.borderRadius } : {}),
            ...(voyageTheme.section.width ? { width: voyageTheme.section.width } : {})
          } : undefined}
        >
          <div
            className="vs-container"
            style={voyageTheme?.container ? {
              ...(voyageTheme.container.maxWidth ? { maxWidth: voyageTheme.container.maxWidth } : {}),
              ...(voyageTheme.container.margin ? { margin: voyageTheme.container.margin } : {}),
              ...(voyageTheme.container.gap ? { gap: voyageTheme.container.gap } : {})
            } : undefined}
          >
            <h2
              className="vs-heading"
              style={voyageTheme?.title ? {
                ...(voyageTheme.title.color ? { color: voyageTheme.title.color } : {}),
                ...(voyageTheme.title.fontSize ? { fontSize: voyageTheme.title.fontSize } : {}),
                ...(voyageTheme.title.fontWeight ? { fontWeight: voyageTheme.title.fontWeight } : {}),
                ...(voyageTheme.title.fontFamily ? { fontFamily: voyageTheme.title.fontFamily } : {}),
                ...(voyageTheme.title.letterSpacing ? { letterSpacing: voyageTheme.title.letterSpacing } : {}),
                ...(voyageTheme.title.lineHeight ? { lineHeight: voyageTheme.title.lineHeight } : {}),
                ...(voyageTheme.title.margin ? { margin: voyageTheme.title.margin } : {})
              } : undefined}
            >
              {(voyage.title || "Un voyage,\npas seulement\nun événement.").split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i < (voyage.title || '').split('\n').length - 1 && <br />}
                </span>
              ))}
            </h2>
            <div
              className="vs-content"
              style={voyageTheme?.content ? {
                ...(voyageTheme.content.maxWidth ? { maxWidth: voyageTheme.content.maxWidth } : {}),
                ...(voyageTheme.content.padding ? { padding: voyageTheme.content.padding } : {})
              } : undefined}
            >
              {voyage.desc1 && (
                <p
                  style={voyageTheme?.desc ? {
                    ...(voyageTheme.desc.color ? { color: voyageTheme.desc.color } : {}),
                    ...(voyageTheme.desc.fontSize ? { fontSize: voyageTheme.desc.fontSize } : {}),
                    ...(voyageTheme.desc.lineHeight ? { lineHeight: voyageTheme.desc.lineHeight } : {}),
                    ...(voyageTheme.desc.fontFamily ? { fontFamily: voyageTheme.desc.fontFamily } : {}),
                    ...(voyageTheme.desc.margin ? { margin: voyageTheme.desc.margin } : {})
                  } : undefined}
                >
                  {voyage.desc1}
                </p>
              )}
              {voyage.desc2 && (
                <p
                  style={voyageTheme?.desc ? {
                    ...(voyageTheme.desc.color ? { color: voyageTheme.desc.color } : {}),
                    ...(voyageTheme.desc.fontSize ? { fontSize: voyageTheme.desc.fontSize } : {}),
                    ...(voyageTheme.desc.lineHeight ? { lineHeight: voyageTheme.desc.lineHeight } : {}),
                    ...(voyageTheme.desc.fontFamily ? { fontFamily: voyageTheme.desc.fontFamily } : {}),
                    ...(voyageTheme.desc.margin ? { margin: voyageTheme.desc.margin } : {})
                  } : undefined}
                >
                  {voyage.desc2}
                </p>
              )}
            </div>
          </div>
          <style>{`
            .voyage-section {
              background-color: #fff;
              padding: 90px 5vw;
              border-top: 1px solid #e3e3da;
              border-bottom: 1px solid #e3e3da;
            }
            .vs-container {
              max-width: 1050px;
              margin: 0 auto;
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
              gap: 80px;
            }
            .vs-heading {
              flex: 0 0 380px;
              font-family: "Playfair Display", serif;
              font-size: 50px;
              font-weight: 400;
              color: #242727;
              margin: 0;
              line-height: 1.18;
              letter-spacing: -0.5px;
            }
            .vs-content {
              flex: 1;
              max-width: 520px;
              padding-top: 10px;
            }
            .vs-content p {
              font-size: 15px;
              line-height: 1.85;
              color: #555d55;
              margin-bottom: 24px;
            }
            .vs-content p:last-child {
              margin-bottom: 0;
            }
            @media (max-width: 900px) {
              .voyage-section {
                padding: 50px 5vw;
              }
              .vs-container {
                flex-direction: column;
                gap: 32px;
              }
              .vs-heading {
                flex: auto;
                font-size: 36px;
              }
              .vs-content {
                padding-top: 0;
                max-width: 100%;
              }
            }
          `}</style>
        </section>

        <section
          className={"section"}
          style={getStyleObj(regardTheme?.topSection)}
        >
          <a
            className={"text-link"}
            href={regard.topLinkUrl || "/inspirations#janvier"}
            style={getStyleObj(regardTheme?.topLink)}
          >
            {regard.topLinkText || "Retrouver les inspirations de la saison"}
          </a>
        </section>
        <section
          className={"festival-context"}
          id={"lecture-3"}
          style={getStyleObj(regardTheme?.section)}
        >
          <div style={getStyleObj(regardTheme?.mainDiv)}>
            <p
              className={"eyebrow"}
              style={getStyleObj(regardTheme?.eyebrow)}
            >
              {regard.eyebrow || "LE REGARD INDEORA"}
            </p>
            <h2 style={getStyleObj(regardTheme?.title)}>
              {regard.title || "Choisir sa façon de célébrer."}
            </h2>
            <p style={getStyleObj(regardTheme?.desc)}>
              {regard.desc || "Dans une ville, en petit comité ou avec une rencontre préparée : la même fête peut se vivre de plusieurs façons. Nous discutons de votre aisance avec les couleurs, l’eau et l’affluence avant de choisir le cadre."}
            </p>
          </div>
          <aside style={getStyleObj(regardTheme?.aside)}>
            <p
              className={"eyebrow"}
              style={getStyleObj(regardTheme?.asideEyebrow)}
            >
              {regard.asideEyebrow || "POUR BIEN LE VIVRE"}
            </p>
            <p style={getStyleObj(regardTheme?.asideDesc)}>
              {regard.asideDesc || "Prévoir une tenue que les couleurs peuvent marquer, protéger le matériel photographique et conserver la possibilité de rester à l’écart. Le programme privilégie un accompagnement et des temps de pause."}
            </p>
            <a
              className={"text-link"}
              href={regard.asideLinkUrl || "/creer-mon-voyage?envie=holi"}
              style={getStyleObj(regardTheme?.asideLink)}
            >
              {regard.asideLinkText || "Imaginer mon voyage autour de cette fête"}
            </a>
          </aside>
        </section>
        <section className={"page-cta section"}>
          <p className={"eyebrow"}>{cta.eyebrow}</p>
          <h2>{cta.title}</h2>
          <p>{cta.desc}</p>
          <a
            className={"button gold"}
            href={cta.buttonLink || "/creer-mon-voyage?envie=Holi,%20le%20printemps%20en%20couleurs"}
          >
            {cta.buttonText || "Créons votre voyage"}
          </a>
        </section>
        <section
          className={"why-indeora section"}
          aria-label={"Pourquoi voyager avec Indeora"}
        >
          <div className={"why-heading"}>
            <div>
              <p className={"eyebrow"}>{why.eyebrow}</p>
              <h2>
                {why.title_start} <em>{why.title_em}</em>
              </h2>
            </div>
            <a className={"text-link"} href={why.linkUrl || "/a-propos"}>
              {why.linkText || "Rencontrer notre équipe →"}
            </a>
          </div>
          <div className={"why-grid"}>
            <article>
              <span className={"why-illustration why-illustration-1"} aria-hidden={"true"}></span>
              <h3>{why.box1_title}</h3>
              <p>{why.box1_desc}</p>
            </article>
            <article>
              <span className={"why-illustration why-illustration-2"} aria-hidden={"true"}></span>
              <h3>{why.box2_title}</h3>
              <p>{why.box2_desc}</p>
            </article>
            <article>
              <span className={"why-illustration why-illustration-3"} aria-hidden={"true"}></span>
              <h3>{why.box3_title}</h3>
              <p>{why.box3_desc}</p>
            </article>
            <article>
              <span className={"why-illustration why-illustration-4"} aria-hidden={"true"}></span>
              <h3>{why.box4_title}</h3>
              <p>{why.box4_desc}</p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
