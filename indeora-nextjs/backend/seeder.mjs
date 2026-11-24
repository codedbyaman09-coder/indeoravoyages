import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '1234',
  database: process.env.DB_NAME || 'indeora_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const settings = {
  "navbar_logo": "/uploads/logo-1795412375160.png",
  "home_hero": {
    "eyebrow": "INDEORA VOYAGES · AGENCE LOCALE FRANCOPHONE",
    "title1": "L'Inde,",
    "title2": "intensément vôtre.",
    "desc1": "Des palais à l'intimité d'un village.",
    "desc2": "L'exception se vit, elle ne se ressemble pas.",
    "btnText": "Explorer les itinéraires",
    "btnLink": "/voyages",
    "bgImage": "/hero-reference-opt-1600.webp"
  },
  "home_welcome": {
    "postcardImg": "/postcard-natural.webp",
    "promise1Img": "/promise-compass-sketch.png",
    "promise1Title": "Où vous voulez",
    "promise1Desc": "Des régions iconiques aux trésors méconnus, nous créons votre itinéraire idéal.",
    "promise2Img": "/promise-calendar-sketch.png",
    "promise2Title": "Quand vous voulez",
    "promise2Desc": "Nous adaptons votre voyage au bon moment, selon vos envies.",
    "promise3Img": "/promise-notebook-sketch.png",
    "promise3Title": "Comme vous aimez voyager",
    "promise3Desc": "Aventure, culture, nature ou bien-être : un voyage à votre image."
  },
  "home_intro": {
    "title": "L'Inde, au-delà du premier regard.",
    "paragraph1": "L'Inde attire par ses palais, ses paysages et ses traditions. Elle se découvre aussi dans un atelier, autour d'un thé, dans les rues d'une petite ville. Pour comprendre un lieu, il faut parfois ralentir, écouter et laisser une rencontre prendre sa place.",
    "paragraph2": "Depuis 2012, j'accompagne des voyageurs francophones à travers l'Inde. Avec l'équipe Indeora, nous partageons notre connaissance du terrain pour vous aider à choisir vos régions, comprendre les étapes et préparer un voyage qui respecte votre curiosité et votre rythme.",
    "authorText": "Vishnu Swami · Fondateur et guide francophone",
    "authorLink": "/a-propos"
  },
  "destinations_hero": {
    "eyebrow": "DESTINATIONS EN INDE",
    "title1": "Une terre.",
    "title2": "Mille façons de voyager.",
    "desc": "Du Rajasthan aux backwaters, des ghats du Gange aux horizons du Ladakh. Le bon voyage commence par l’Inde qui vous attire.",
    "bgImage": "/hero-reference-opt-1600.webp",
    "styles": {
      "section": {
        "backgroundColor": "transparent",
        "margin": "-102px 0 0 0",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "100%",
        "height": "710px",
        "gap": "0"
      },
      "bgImage": {
        "margin": "0",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center"
      },
      "eyebrow": {
        "color": "#ead2a3",
        "backgroundColor": "transparent",
        "fontSize": "11px",
        "fontWeight": "400",
        "fontFamily": "inherit",
        "textAlign": "left",
        "textTransform": "uppercase",
        "letterSpacing": "1.8px",
        "lineHeight": "1.85",
        "margin": "0 0 25px",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "auto",
        "height": "auto"
      },
      "title1": {
        "color": "#fff8e9",
        "backgroundColor": "transparent",
        "fontSize": "clamp(43px, 4.6vw, 68px)",
        "fontWeight": "400",
        "fontFamily": "'Playfair Display', serif",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "-1px",
        "lineHeight": "1.12",
        "margin": "0",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "auto",
        "height": "auto"
      },
      "title2": {
        "color": "#fff8e9",
        "backgroundColor": "transparent",
        "fontSize": "clamp(43px, 4.6vw, 68px)",
        "fontWeight": "400",
        "fontFamily": "'Playfair Display', serif",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "-1px",
        "lineHeight": "1.12",
        "margin": "0",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "auto",
        "height": "auto"
      },
      "desc": {
        "color": "#f4f1e9",
        "backgroundColor": "transparent",
        "fontSize": "17px",
        "fontWeight": "400",
        "fontFamily": "inherit",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.85",
        "margin": "25px 0 0",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "auto",
        "height": "auto"
      }
    }
  },
  "destinations_banner": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.",
    "image": "",
    "styles": {
      "section": {
        "backgroundColor": "#f6eedb",
        "margin": "-47px auto 28px",
        "padding": "18px 26px 18px 90px",
        "border": "1px solid #ded1b1",
        "borderRadius": "0px",
        "width": "72.6%",
        "height": "",
        "gap": "25px"
      },
      "eyebrow": {
        "color": "#946d3e",
        "backgroundColor": "",
        "fontSize": "11px",
        "fontWeight": "400",
        "fontFamily": "",
        "textAlign": "left",
        "textTransform": "uppercase",
        "letterSpacing": "2px",
        "lineHeight": "1.6",
        "margin": "0 0 8px",
        "padding": "0px",
        "border": "",
        "borderRadius": "",
        "width": "",
        "height": ""
      },
      "title": {
        "color": "#244330",
        "backgroundColor": "",
        "fontSize": "25px",
        "fontWeight": "400",
        "fontFamily": "'Playfair Display', serif",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.22",
        "margin": "0 0 9px",
        "padding": "0px",
        "border": "",
        "borderRadius": "",
        "width": "",
        "height": ""
      },
      "desc": {
        "color": "#5a604c",
        "backgroundColor": "",
        "fontSize": "15px",
        "fontWeight": "400",
        "fontFamily": "'Playfair Display', serif",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.55",
        "margin": "0px",
        "padding": "0px",
        "border": "",
        "borderRadius": "",
        "width": "",
        "height": ""
      },
      "image": {
        "margin": "0px",
        "padding": "0px",
        "border": "0px",
        "borderRadius": "50%",
        "width": "138px",
        "height": "138px",
        "objectFit": "",
        "objectPosition": ""
      }
    }
  },
  "destinations_chapters": [
    {
      "id": "inde-du-nord",
      "eyebrow": "Forteresses, villes peintes et routes du désert.",
      "title": "Le Rajasthan, mémoire des royaumes.",
      "desc": "Le Nord relie le patrimoine moghol aux paysages du Rajasthan. Nous alternons les grands sites et les haltes qui permettent de regarder le quotidien.",
      "link": "/inde-du-nord",
      "linkText": "Découvrir cette région",
      "image": "/jaipur-opt-960.webp",
      "cards": [
        {
          "link": "/rajasthan",
          "image": "/jaipur-opt-960.webp",
          "eyebrow": "15 jours suggérés",
          "title": "De palais en villages",
          "desc": "Le Rajasthan emblématique, à votre rythme.",
          "linkText": "Découvrir ce voyage"
        },
        {
          "link": "/rajasthan-rural",
          "image": "/guide-reference-opt-942.webp",
          "eyebrow": "Voyage à personnaliser",
          "title": "Le Rajasthan rural",
          "desc": "Désert, villages et paysages sauvages.",
          "linkText": "Découvrir ce voyage"
        }
      ]
    },
    {
      "id": "inde-du-sud",
      "eyebrow": "Tamil Nadu · Kerala · Karnataka",
      "title": "L’Inde des eaux et des temples.",
      "desc": "Un rythme différent, souvent plus doux. On traverse des paysages luxuriants, du Tamil Nadu aux eaux tranquilles du Kerala.",
      "link": "/inde-du-sud",
      "linkText": "Découvrir cette région",
      "image": "/kerala-opt-960.webp",
      "cards": [
        {
          "link": "/parfums-du-sud",
          "image": "/kerala-opt-960.webp",
          "eyebrow": "12 jours suggérés",
          "title": "Du Tamil Nadu au Kerala",
          "desc": "Des temples aux backwaters, entre culture et douceur.",
          "linkText": "Découvrir ce voyage"
        },
        {
          "link": "/karnataka",
          "image": "/artisan-reference-opt-946.webp",
          "eyebrow": "Voyage à personnaliser",
          "title": "Le Karnataka, terres de royaumes",
          "desc": "Mysore, Coorg et Hampi, avant Goa.",
          "linkText": "Découvrir ce voyage"
        }
      ]
    },
    {
      "id": "himalaya-ladakh",
      "eyebrow": "Monastères, vallées et hautes altitudes.",
      "title": "L’horizon prend de la hauteur.",
      "desc": "Le Ladakh offre des horizons minéraux grandioses et une culture bouddhiste vivante, accessible principalement en été.",
      "link": "/himalaya-ladakh",
      "linkText": "Découvrir cette région",
      "image": "/himalaya-opt-960.webp",
      "cards": [
        {
          "link": "/ladakh-route",
          "image": "/ladakh-opt-960.webp",
          "eyebrow": "Route de montagne",
          "title": "Vers le Ladakh, par la route",
          "desc": "Amritsar, Manali et Jispa jusqu’à Leh.",
          "linkText": "Découvrir ce voyage"
        },
        {
          "link": "/ladakh-essentiel",
          "image": "/ladakh-opt-960.webp",
          "eyebrow": "Vallées & monastères",
          "title": "Le Ladakh, l’essentiel",
          "desc": "Leh, Nubra et Pangong, selon les conditions.",
          "linkText": "Découvrir ce voyage"
        }
      ]
    },
    {
      "id": "gange-spiritualite",
      "eyebrow": "Rishikesh · Varanasi · Bengale",
      "title": "Suivre le courant. Écouter une ville.",
      "desc": "De l’effervescence des pèlerinages de Varanasi à l’atmosphère littéraire et coloniale de Kolkata. Une Inde plus intense.",
      "link": "/gange-spiritualite",
      "linkText": "Découvrir cette région",
      "image": "/varanasi-opt-960.webp",
      "cards": [
        {
          "link": "/sources-gange",
          "image": "/varanasi-opt-960.webp",
          "eyebrow": "Culture & spiritualité",
          "title": "Aux sources du Gange",
          "desc": "Rishikesh, Haridwar et Varanasi.",
          "linkText": "Découvrir ce voyage"
        },
        {
          "link": "/gange-bengale",
          "image": "/varanasi-opt-960.webp",
          "eyebrow": "Voyage culturel",
          "title": "Du Gange au Bengale",
          "desc": "Varanasi, Patna et Kolkata.",
          "linkText": "Découvrir ce voyage"
        }
      ]
    }
  ],
  "page_rajasthan_hero": {
    "eyebrow": "RAJASTHAN",
    "caption": "Le fort d’Amber, près de Jaipur",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-rajasthan-1600.webp"
  },
  "page_rajasthan_guide": {
    "title": "Rajasthan",
    "tagline": "Palais, villes peintes et routes du désert.",
    "description": "Le Rajasthan attire par ses palais, mais son intérêt se prolonge dans les marchés, les ateliers et les campagnes. Les grandes villes peuvent former l’ossature du voyage ; les étapes intermédiaires lui donnent une dimension plus personnelle.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l'Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-rajasthan-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Rajasthan relie les anciennes cours rajputes aux paysages du Thar et des Aravalli. Les forts et les palais racontent l’organisation du pouvoir, mais les villes habitées, les marchés et les villages donnent au patrimoine sa dimension quotidienne.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-rajasthan-960.webp",
    "storyImageCaption": "Le fort de Mehrangarh, à Jodhpur",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_haryana_hero": {
    "eyebrow": "HARYANA",
    "caption": "Brahma Sarovar, à Kurukshetra",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-haryana-1600.webp"
  },
  "page_haryana_guide": {
    "title": "Haryana",
    "tagline": "Entre mémoire sacrée et campagne du Nord.",
    "description": "Souvent traversé depuis Delhi, l’Haryana peut aussi devenir une étape de voyage. Son intérêt se trouve dans les récits de Kurukshetra, ses jardins et les paysages agricoles plutôt que dans une succession de grandes villes touristiques.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l'Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "L’Haryana permet de relier les récits de Kurukshetra, les grandes batailles de Panipat et des traces archéologiques plus anciennes. La région offre une lecture du nord de l’Inde qui complète utilement un séjour à Delhi.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-haryana-960.webp",
    "storyImageCaption": "Gurugram à la nuit tombée",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "test_json": {
    "hello": "world"
  },
  "page_punjab_hero": {
    "eyebrow": "PUNJAB",
    "caption": "Le Temple d’Or d’Amritsar",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-punjab-1600.webp"
  },
  "page_punjab_guide": {
    "title": "Punjab",
    "tagline": "L’hospitalité, les récoltes et la mémoire du Nord.",
    "description": "Le Punjab est une terre de grandes plaines où la vie religieuse, l’agriculture et l’histoire récente se croisent. Amritsar mérite du temps pour une découverte attentive, au-delà d’une seule visite du Temple d’Or.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-punjab-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Temple d’Or d’Amritsar permet d’aborder la tradition sikh ; Jallianwala Bagh rappelle un épisode douloureux de la période coloniale. Les palais de Patiala et de Kapurthala offrent d’autres perspectives sur l’histoire du Punjab.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-punjab-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Qila Mubarak, à Patiala",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_himachal-pradesh_guide": {
    "title": "Himachal Pradesh",
    "tagline": "Vallées himalayennes et maisons de montagne.",
    "description": "L’Himachal change fortement d’une vallée à l’autre. Shimla, Dharamshala et le Spiti ne sont pas des étapes interchangeables : altitude, routes et saisons doivent guider le choix du parcours.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-himachal-pradesh-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Les vallées de l’Himachal possèdent des patrimoines différents. Shimla conserve des bâtiments de l’époque coloniale, Naggar associe le bois et la pierre, et Dharamshala ouvre une autre perspective sur les traditions bouddhiques tibétaines.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-himachal-pradesh-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Le Ridge, à Shimla",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_himachal-pradesh_hero": {
    "eyebrow": "HIMACHAL PRADESH",
    "caption": "Les paysages himalayens sur la route de Manali",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-himachal-pradesh-1600.webp"
  },
  "page_uttarakhand_hero": {
    "eyebrow": "UTTARAKHAND",
    "caption": "Le Gange à Rishikesh",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-uttarakhand-1600.webp"
  },
  "page_uttar-pradesh_hero": {
    "eyebrow": "UTTAR PRADESH",
    "caption": "Le Taj Mahal à Agra",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-uttar-pradesh-1600.webp"
  },
  "page_uttar-pradesh_guide": {
    "title": "Uttar Pradesh",
    "tagline": "Le Gange, les villes mogholes et les chemins sacrés.",
    "description": "L’Uttar Pradesh réunit des lieux célèbres dont les expériences sont très différentes. Agra n’a pas le rythme de Varanasi ; les distances et les liaisons doivent permettre de vivre chaque ville au-delà d’une visite rapide.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-uttar-pradesh-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le patrimoine moghol d’Agra, la culture d’Awadh à Lucknow et les traditions religieuses de la vallée du Gange donnent plusieurs fils de lecture. Ayodhya, Sarnath et les autres lieux de pèlerinage demandent aussi une présentation de leurs récits et de leurs pratiques.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-uttar-pradesh-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Les ghats de Varanasi",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_uttar-pradesh_theme_hero": "",
  "page_bihar_hero": {
    "eyebrow": "BIHAR",
    "caption": "Le temple de la Mahabodhi à Bodh Gaya",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-bihar-1600.webp"
  },
  "page_bihar_guide": {
    "title": "Bihar",
    "tagline": "Sur les chemins du Bouddha et des savoirs anciens.",
    "description": "Le Bihar associe l’histoire du bouddhisme, les traces des royaumes anciens et la vie quotidienne de la plaine du Gange. Les sites gagnent à être accompagnés d’explications plutôt qu’enchaînés comme une liste de monuments.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-bihar-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le bouddhisme, le jaïnisme et les grands centres d’enseignement comme Nalanda donnent au Bihar une place singulière. Les étapes se comprennent mieux lorsqu’on prend le temps de relier chaque lieu aux textes, aux maîtres et aux communautés qui l’ont façonné.",
    "storyDesc2": "Prendre le temps d’écouter et d’observer permet de dépasser les premières impressions. Nous vous aidons à trouver le bon rythme entre les sites majeurs et les rencontres de village.",
    "storyImage": "/state-editorial-bihar-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Golghar, à Patna",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_jharkhand_hero": {
    "eyebrow": "JHARKHAND",
    "caption": "Les chutes de Hundru",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-jharkhand-1600.webp"
  },
  "page_jharkhand_guide": {
    "title": "Jharkhand",
    "tagline": "Plateaux, cascades et traditions des villages.",
    "description": "Le Jharkhand propose un voyage tourné vers les reliefs, la forêt et les cultures locales. Ses sites religieux et ses traditions artistiques ajoutent une profondeur qui mérite un accompagnement attentif.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-jharkhand-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Les reliefs, les forêts et les cascades du Jharkhand côtoient des villes de pèlerinage et des centres industriels. Les temples en terre cuite de Maluti apportent encore un autre regard sur le patrimoine régional.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-jharkhand-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Les chutes de Dassam",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_west-bengal_hero": {
    "eyebrow": "BENGALE OCCIDENTAL",
    "caption": "Le Kangchenjunga depuis Darjeeling",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-west-bengal-1600.webp"
  },
  "page_west-bengal_guide": {
    "title": "Bengale occidental",
    "tagline": "Kolkata, les arts et les paysages du delta.",
    "description": "Le Bengale occidental relie une grande ville culturelle, les collines du nord et les paysages du delta. Ces trois mondes sont éloignés : mieux vaut en choisir deux ou disposer d’un temps suffisant pour les réunir.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-west-bengal-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Bengale-Occidental relie le patrimoine urbain de Kolkata, les temples en terre cuite de Bishnupur et les paysages de thé de Darjeeling. Les mangroves des Sundarbans ouvrent encore un autre univers, à envisager comme un parcours spécifique.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-west-bengal-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Le Victoria Memorial, à Kolkata",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_odisha_hero": {
    "eyebrow": "ODISHA",
    "caption": "Le temple du Soleil à Konark",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-odisha-1600.webp"
  },
  "page_odisha_guide": {
    "title": "Odisha",
    "tagline": "Temples, ateliers et lagunes de la côte orientale.",
    "description": "L’Odisha associe un patrimoine de temples exceptionnel, une côte vivante et des traditions artistiques fortes. Un parcours peut rester compact autour de Bhubaneswar, Puri et Konark, avec du temps pour les ateliers.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-odisha-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Les temples, les anciens sites jaïns et le littoral dessinent plusieurs facettes de l’Odisha. Bhubaneswar et Puri permettent d’aborder l’architecture et la vie religieuse, tandis que les paysages côtiers donnent au séjour un autre rythme.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-odisha-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Les grottes d’Udayagiri et de Khandagiri",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_chhattisgarh_guide": {
    "title": "Chhattisgarh",
    "tagline": "Forêts, cascades et métiers de la matière.",
    "description": "Le Chhattisgarh propose un voyage de proximité, entre patrimoine, paysages forestiers et savoir-faire. Le Bastar possède sa propre profondeur culturelle ; les rencontres doivent être organisées avec des personnes qui connaissent réellement le terrain.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-chhattisgarh-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Les paysages forestiers et les traditions du Bastar donnent au Chhattisgarh une identité singulière. Le patrimoine ne se limite pas aux monuments : il se lit aussi dans les objets, les marchés et les relations des communautés à leur environnement.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-chhattisgarh-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Les chutes de Tirathgarh",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_chhattisgarh_hero": {
    "eyebrow": "CHHATTISGARH",
    "caption": "Les chutes de Chitrakote",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-chhattisgarh-1600.webp"
  },
  "page_andhra-pradesh_guide": {
    "title": "Andhra Pradesh",
    "tagline": "Temples, rivages et vallées de l’Est.",
    "description": "Le littoral du golfe du Bengale et les collines de l’intérieur offrent deux lectures complémentaires de cet État de langue télougoue. Le patrimoine religieux y occupe une place forte, mais les paysages côtiers permettent aussi des étapes plus lentes.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-andhra-pradesh-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Les vallées de la Krishna et de la Godavari relient l’agriculture, les villes et les sanctuaires. Amaravati conserve une mémoire bouddhique, tandis que Lepakshi témoigne de l’architecture de Vijayanagara. Cette diversité invite à choisir un fil conducteur plutôt qu’à multiplier les étapes.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-andhra-pradesh-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Visakhapatnam et le golfe du Bengale",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_andhra-pradesh_hero": {
    "eyebrow": "ANDHRA PRADESH",
    "caption": "Le sanctuaire de Tirumala",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-andhra-pradesh-1600.webp"
  },
  "page_telangana_guide": {
    "title": "Telangana",
    "tagline": "Hyderabad et les héritages du Deccan.",
    "description": "Le Telangana associe la vie urbaine de Hyderabad aux héritages du Deccan et des Kakatiya. Quelques jours dans la capitale peuvent être prolongés par un parcours culturel sans multiplier les déplacements.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-telangana-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Telangana réunit l’héritage des Kakatiya autour de Warangal et celui des souverains Qutb Shahi à Hyderabad. Forts, temples et quartiers anciens permettent de lire ces périodes sans oublier les usages contemporains des villes.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-telangana-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Le fort de Golconda",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_telangana_hero": {
    "eyebrow": "TELANGANA",
    "caption": "Le Charminar à Hyderabad",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-telangana-1600.webp"
  },
  "page_tamil-nadu_hero": {
    "eyebrow": "TAMIL NADU",
    "caption": "Le temple de Brihadisvara à Thanjavur",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-tamil-nadu-1600.webp"
  },
  "page_tamil-nadu_guide": {
    "title": "Tamil Nadu",
    "tagline": "Temples vivants et mémoire de la côte tamoule.",
    "description": "Le Tamil Nadu se comprend à travers des temples qui restent des lieux de vie, une langue et des arts aux traditions fortes. Un parcours gagne à alterner monuments, ateliers et moments dans les rues plutôt que répéter les visites religieuses.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-tamil-nadu-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Les monuments pallava de Mamallapuram et les temples chola de Thanjavur ouvrent des chapitres différents de l’histoire tamoule. Les sanctuaires restent aussi des lieux de pratique, où l’architecture et les usages doivent se comprendre ensemble.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-tamil-nadu-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Le temple du Rivage, à Mamallapuram",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_tamil-nadu_theme_hero": {},
  "page_kerala_hero": {
    "eyebrow": "KERALA",
    "caption": "Les canaux et les palmiers des backwaters",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-kerala-1600.webp"
  },
  "page_kerala_guide": {
    "title": "Kerala",
    "tagline": "Les eaux lentes et les collines des épices.",
    "description": "Le Kerala se prête à un voyage qui alterne eau, ville et montagne. Une traversée gagne en qualité quand elle garde du temps pour regarder le quotidien, plutôt que multiplier bateaux, plages et changements d’hôtel.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-kerala-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Kerala se découvre à travers ses ports, ses voies d’eau et ses reliefs. Les échanges anciens de Kochi, les paysages du lac Vembanad et les plantations de Munnar permettent de construire un séjour aux ambiances complémentaires.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-kerala-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Les plantations de thé de Munnar",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_kerala_theme_hero": {},
  "page_karnataka_hero": {
    "eyebrow": "KARNATAKA",
    "caption": "Le char de pierre de Hampi",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-karnataka-1024.webp"
  },
  "page_karnataka_guide": {
    "title": "Karnataka",
    "tagline": "Royaumes de pierre, café et villes vivantes.",
    "description": "Le Karnataka relie des patrimoines monumentaux très différents, des grandes villes et les paysages des Ghâts occidentaux. Hampi gagne à avoir sa propre étape plutôt qu’être un simple détour entre deux villes.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-karnataka-1024.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Karnataka permet de lire plusieurs périodes de l’histoire du sud de l’Inde : les Chalukya autour de Badami, Vijayanagara à Hampi et les traditions royales de Mysuru. Ces ensembles gagnent à être visités avec du temps entre les étapes.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-karnataka-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Le palais de Mysuru",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_karnataka_theme_hero": {},
  "page_maharashtra_hero": {
    "eyebrow": "MAHARASHTRA",
    "caption": "Mumbai, la Porte de l’Inde et le front de mer",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-maharashtra-1600.webp"
  },
  "page_maharashtra_guide": {
    "title": "Maharashtra",
    "tagline": "La ville, les grottes et les reliefs du Deccan.",
    "description": "Le Maharashtra réunit l’énergie de Mumbai, les patrimoines rupestres de l’intérieur et la côte du Konkan. Un séjour convaincant choisit entre ces grandes directions, ou prévoit des liaisons adaptées pour les réunir.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-maharashtra-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Des empires anciens aux pouvoirs du Deccan et à l’histoire marathe, le Maharashtra réunit plusieurs strates historiques. Les grottes d’Ajanta et d’Ellora offrent une lecture monumentale ; les villes et les forteresses racontent d’autres trajectoires.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-maharashtra-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Le temple de Kailasa, à Ellora",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_madhya-pradesh_hero": {
    "eyebrow": "Madhya Pradesh",
    "caption": "Le temple Dulhadeo à Khajuraho",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-madhya-pradesh-1600.webp"
  },
  "page_madhya-pradesh_guide": {
    "title": "Madhya Pradesh",
    "tagline": "Au cœur de l’Inde, monuments et paysages sauvages.",
    "description": "Le Madhya Pradesh occupe le centre géographique du voyage autant que celui de l’Inde. Ses monuments, ses villes historiques et ses parcs sont éloignés les uns des autres : le parcours doit choisir un fil conducteur.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-madhya-pradesh-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Les temples de Khajuraho, les abris peints de Bhimbetka et les palais d’Orchha montrent la profondeur historique de l’Inde centrale. Gwalior ajoute un autre chapitre à cette découverte des pouvoirs, des architectures et des récits.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-madhya-pradesh-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Le grand stupa de Sanchi",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_gujarat_hero": {
    "eyebrow": "Gujarat",
    "caption": "Rani ki Vav, le puits à degrés de Patan",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-gujarat-1600.webp"
  },
  "page_gujarat_guide": {
    "title": "Gujarat",
    "tagline": "Textiles, villes anciennes et horizons salés.",
    "description": "Le Gujarat relie une histoire marchande, des patrimoines religieux et des savoir-faire textiles très divers. Ahmedabad, le Kutch et la péninsule ne se visitent pas au même rythme : les réunir suppose de respecter les distances.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-gujarat-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Gujarat rassemble des villes historiques, des sanctuaires côtiers et de grands paysages salins. Rani ki Vav à Patan et le temple du Soleil de Modhera complètent les étapes d’Ahmedabad et rappellent la richesse du patrimoine architectural.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-gujarat-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Les paysages salins du Rann de Kutch",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_inde_du_nord_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Destinations",
    "breadcrumbText": "Rajasthan & Inde du Nord",
    "image": "/jaipur-opt-1600.webp",
    "imageAlt": "Le Rajasthan, mémoire des royaumes.",
    "eyebrow": "DESTINATION · Forteresses, villes peintes et routes du désert.",
    "title": "Le Rajasthan, mémoire des royaumes.",
    "desc": "Le Nord relie le patrimoine moghol aux paysages du Rajasthan. Nous alternons les grands sites et les haltes qui permettent de regarder le quotidien."
  },
  "page_inde_du_nord_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_inde_du_nord_nav": [
    {
      "label": "La région",
      "url": "#comprendre"
    },
    {
      "label": "Géographie",
      "url": "#geographie"
    },
    {
      "label": "Histoire",
      "url": "#histoire"
    },
    {
      "label": "Lieux à visiter",
      "url": "#lieux"
    },
    {
      "label": "Saveurs",
      "url": "#saveurs"
    },
    {
      "label": "Vie locale",
      "url": "#vie-locale"
    },
    {
      "label": "Préparer le voyage",
      "url": "#preparer"
    },
    {
      "label": "Idées de voyage",
      "url": "#idees-voyage"
    }
  ],
  "page_inde_du_nord_region": {
    "title": "Qu’est-ce que le Rajasthan ?",
    "image": "/guide-reference-opt-942.webp",
    "imageAlt": "Une rencontre accompagnée au Rajasthan.",
    "caption": "Une rencontre accompagnée au Rajasthan.",
    "desc1": "Le Rajasthan se situe dans le nord-ouest de l’Inde. Son nom évoque le « pays des rois », mais ses palais ne racontent qu’une partie de son histoire : marchands, artisans, agriculteurs, musiciens et communautés rurales ont aussi façonné cette région. On vient pour ses forteresses et ses villes anciennes ; on y reste volontiers pour les ruelles, les marchés et les paysages entre deux étapes.",
    "desc2": "C’est une bonne porte d’entrée pour une première découverte culturelle de l’Inde. L’architecture se lit facilement, les villes ont chacune leur caractère et les expériences peuvent varier : un musée le matin, un atelier de textile l’après-midi, puis une promenade au calme. Un parcours équilibré laisse le temps de comprendre les lieux plutôt que d’enchaîner les monuments."
  },
  "page_inde_du_nord_trips_header": {
    "eyebrow": "POUR IMAGINER VOTRE PARCOURS",
    "title": "Deux idées de voyage dans cette région."
  },
  "page_inde_du_nord_saveurs": {
    "title": "Ce que l’on peut goûter.",
    "image": "/meal-inde-du-nord-1200.webp",
    "imageAlt": "Dal baati churma du Rajasthan, servi avec chaach et sauce à l’ail.",
    "caption": "Dal baati churma du Rajasthan, servi avec chaach et sauce à l’ail.",
    "creditText": "Photo : Rishabhbenganijain · CC BY-SA 4.0 · format WebP",
    "creditLink": "https://commons.wikimedia.org/wiki/File:Dal-Batti-Churma.jpg",
    "desc1": "La cuisine reflète notamment la disponibilité limitée de l’eau dans l’ouest et les traditions des différentes communautés. Le dal baati churma associe lentilles, pains cuits et préparation sucrée. Les gatte sont faits de farine de pois chiche ; le ker sangri utilise des produits du désert. Les pains de millet, les kachoris et les préparations à base de lait offrent d’autres découvertes.",
    "desc2": "Le laal maas est un plat de viande relevé, mais toute la cuisine du Rajasthan n’est pas très pimentée. Les tables végétariennes sont nombreuses. À Bikaner, les bhujias font partie des spécialités locales ; le ghevar accompagne certaines fêtes. Nous pouvons prévoir une découverte culinaire ou un repas chez l’habitant lorsqu’un accueil est organisé. Indiquez vos allergies et demandez une préparation adaptée à votre tolérance au piment."
  },
  "page_inde_du_nord_why": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title_start": "Pourquoi voyager ",
    "title_em": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "box1_title": "Experts locaux",
    "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
    "box2_title": "Voyages sur mesure",
    "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
    "box3_title": "Guides privés",
    "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
    "box4_title": "Assistance voyage 24h/24 et 7j/7",
    "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
  },
  "page_inde_du_nord_theme_hero": {
    "section": {
      "backgroundColor": "",
      "margin": "-102px 0 0 0",
      "padding": "0px",
      "border": "",
      "borderRadius": "",
      "width": "100%",
      "height": "620px"
    },
    "image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover",
      "objectPosition": "center",
      "margin": "0px",
      "padding": "0px"
    },
    "breadcrumbs": {
      "color": "#f5f0e5",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "width": "",
      "maxWidth": "900px"
    },
    "eyebrow": {
      "color": "#ead2a3",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.8px",
      "lineHeight": "1.6",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "title": {
      "color": "#fff8e9",
      "backgroundColor": "",
      "fontSize": "68px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-1px",
      "lineHeight": "1.12",
      "margin": "0 0 24px",
      "padding": "0px"
    },
    "desc": {
      "color": "#f4f1e9",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_inde_du_nord_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "page_inde_du_nord_theme_nav": {
    "nav": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "16px 7%",
      "border": "1px solid #ddd8ce",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "4px 28px"
    },
    "link": {
      "color": "#393e3a",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.5",
      "margin": "0px",
      "padding": "10px 0"
    }
  },
  "page_inde_du_nord_theme_region": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": "none"
    },
    "image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_inde_du_nord_theme_geographie": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc3": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_inde_du_nord_theme_histoire": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": "none"
    },
    "image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc3": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_inde_du_nord_theme_lieux": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo": {
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": "none"
    },
    "image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "article": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "24px 0",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%"
    },
    "articleTitle": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.2px",
      "lineHeight": "1.35",
      "margin": "0 0 14px",
      "padding": "0px"
    },
    "articleDesc": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_inde_du_nord_theme_lecture1": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_inde_du_nord_theme_trips_header": {
    "section": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "48px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "0px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0 0 30px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "eyebrow": {
      "color": "#a8762e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2.5px",
      "lineHeight": "1.6",
      "margin": "0 0 25px",
      "padding": "0px"
    },
    "title": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "43px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.16",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_inde_du_nord_theme_cards": [
    {
      "card": {
        "backgroundColor": "transparent",
        "margin": "0px",
        "padding": "0px",
        "border": "0px",
        "borderRadius": "0px",
        "width": "100%",
        "maxWidth": "none",
        "height": "auto"
      },
      "image": {
        "width": "100%",
        "height": "350px",
        "objectFit": "cover",
        "objectPosition": "center",
        "borderRadius": "0px",
        "margin": "0px",
        "padding": "0px"
      },
      "content": {
        "backgroundColor": "transparent",
        "margin": "0px",
        "padding": "19px 0 23px",
        "borderBottom": "1px solid #d8d5c9"
      },
      "eyebrow": {
        "color": "#a8762e",
        "backgroundColor": "",
        "fontSize": "11px",
        "fontWeight": "400",
        "fontFamily": "'DM Sans', sans-serif",
        "textAlign": "left",
        "textTransform": "uppercase",
        "letterSpacing": "normal",
        "lineHeight": "1.6",
        "margin": "0 0 11px",
        "padding": "0px"
      },
      "title": {
        "color": "#123f35",
        "backgroundColor": "",
        "fontSize": "29px",
        "fontWeight": "400",
        "fontFamily": "'Playfair Display', serif",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.2",
        "margin": "0 0 14px",
        "padding": "0px"
      },
      "desc": {
        "color": "#424e46",
        "backgroundColor": "",
        "fontSize": "14px",
        "fontWeight": "400",
        "fontFamily": "'DM Sans', sans-serif",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.75",
        "margin": "14px 0 18px",
        "padding": "0px"
      },
      "link": {
        "color": "#a8762e",
        "backgroundColor": "",
        "fontSize": "11px",
        "fontWeight": "400",
        "fontFamily": "'DM Sans', sans-serif",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "1.8px",
        "lineHeight": "1.6",
        "margin": "0px",
        "padding": "0 0 8px"
      }
    },
    {
      "card": {
        "backgroundColor": "transparent",
        "margin": "0px",
        "padding": "0px",
        "border": "0px",
        "borderRadius": "0px",
        "width": "100%",
        "maxWidth": "none",
        "height": "auto"
      },
      "image": {
        "width": "100%",
        "height": "350px",
        "objectFit": "cover",
        "objectPosition": "center",
        "borderRadius": "0px",
        "margin": "0px",
        "padding": "0px"
      },
      "content": {
        "backgroundColor": "transparent",
        "margin": "0px",
        "padding": "19px 0 23px",
        "borderBottom": "1px solid #d8d5c9"
      },
      "eyebrow": {
        "color": "#a8762e",
        "backgroundColor": "",
        "fontSize": "11px",
        "fontWeight": "400",
        "fontFamily": "'DM Sans', sans-serif",
        "textAlign": "left",
        "textTransform": "uppercase",
        "letterSpacing": "normal",
        "lineHeight": "1.6",
        "margin": "0 0 11px",
        "padding": "0px"
      },
      "title": {
        "color": "#123f35",
        "backgroundColor": "",
        "fontSize": "29px",
        "fontWeight": "400",
        "fontFamily": "'Playfair Display', serif",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.2",
        "margin": "0 0 14px",
        "padding": "0px"
      },
      "desc": {
        "color": "#424e46",
        "backgroundColor": "",
        "fontSize": "14px",
        "fontWeight": "400",
        "fontFamily": "'DM Sans', sans-serif",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.75",
        "margin": "14px 0 18px",
        "padding": "0px"
      },
      "link": {
        "color": "#a8762e",
        "backgroundColor": "",
        "fontSize": "11px",
        "fontWeight": "400",
        "fontFamily": "'DM Sans', sans-serif",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "1.8px",
        "lineHeight": "1.6",
        "margin": "0px",
        "padding": "0 0 8px"
      }
    }
  ],
  "page_inde_du_nord_theme_saveurs": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "creditLink": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "5px 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_inde_du_nord_theme_vie_locale": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo1": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "image1": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption1": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "photo2": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "image2": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption2": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_inde_du_nord_theme_preparer": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_inde_du_nord_theme_reperes": {
    "section": {
      "backgroundColor": "#f5f6f3",
      "margin": "0px",
      "padding": "30px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "28px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "nav": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "gap": "8px 20px"
    },
    "link": {
      "color": "#4d5754",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "10px 0"
    }
  },
  "page_inde_du_nord_theme_lecture2": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_inde_du_nord_theme_cta": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "70px 7% 80px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "0px"
    },
    "eyebrow": {
      "color": "#a8762e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "center",
      "textTransform": "uppercase",
      "letterSpacing": "2.5px",
      "lineHeight": "1.6",
      "margin": "0 0 25px",
      "padding": "0px"
    },
    "title": {
      "color": "#193e35",
      "backgroundColor": "",
      "fontSize": "48px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "center",
      "textTransform": "none",
      "letterSpacing": "-0.5px",
      "lineHeight": "1.2",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "center",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.75",
      "margin": "18px 0 25px",
      "padding": "0px"
    },
    "button": {
      "color": "#193e35",
      "backgroundColor": "#c5a059",
      "fontSize": "13px",
      "fontWeight": "500",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "center",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "14px 28px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "auto",
      "height": "auto"
    }
  },
  "page_inde_du_nord_theme_why": {
    "section": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "48px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "0px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0 0 30px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "eyebrow": {
      "color": "#a8762e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2.5px",
      "lineHeight": "1.6",
      "margin": "0 0 25px",
      "padding": "0px"
    },
    "title": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "43px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.16",
      "margin": "0px",
      "padding": "0px"
    },
    "titleEm": {
      "color": "#123f35",
      "fontStyle": "italic",
      "fontWeight": "400"
    },
    "link": {
      "color": "#99533f",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "1.8px",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0 0 8px"
    },
    "grid": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "gap": "22px"
    },
    "article": {
      "backgroundColor": "#303637",
      "margin": "0px",
      "padding": "28px 24px 32px",
      "border": "1px solid #4a5051",
      "borderRadius": "16px"
    },
    "illustration": {
      "width": "80px",
      "height": "74px",
      "margin": "0 auto 16px",
      "padding": "0px",
      "borderRadius": "0px"
    },
    "boxTitle": {
      "color": "#ffffff",
      "backgroundColor": "",
      "fontSize": "22px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "center",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.3",
      "margin": "0 0 12px",
      "padding": "0px"
    },
    "boxDesc": {
      "color": "#e2ded6",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "center",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.75",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_rajasthan_hero": {
    "eyebrow": "RAJASTHAN · CULTURE & RENCONTRES",
    "title": "De palais\nen villages.",
    "desc": "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
    "image": "/jaipur-opt-1600.webp",
    "imageAlt": "Le Hawa Mahal à Jaipur, au Rajasthan"
  },
  "circuit_rajasthan_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "circuit_rajasthan_facts": {
    "dureeLabel": "DURÉE SUGGÉRÉE",
    "dureeValue": "15 jours / 14 nuits",
    "faconLabel": "LA FAÇON DE VOYAGER",
    "faconValue": "Privé · Sur mesure",
    "equipeLabel": "VOTRE ÉQUIPE",
    "equipeValue": "Accompagnement francophone"
  },
  "circuit_rajasthan_chapters": {
    "link1": "L’essentiel",
    "link2": "Le parcours détaillé",
    "link3": "Votre confort",
    "link4": "D’autres idées de voyage",
    "link5": "Personnaliser ce voyage"
  },
  "circuit_rajasthan_highlights": {
    "eyebrow": "LES MOMENTS DU VOYAGE",
    "title": "Ce qui donne son caractère au parcours.",
    "item1Number": "01",
    "item1Text": "Les havelis du Shekhawati",
    "item2Number": "02",
    "item2Text": "Les lacs et les ruelles d’Udaipur",
    "item3Number": "03",
    "item3Text": "L’architecture de Jaipur et le Taj Mahal"
  },
  "circuit_rajasthan_fil_voyage": {
    "title": "Le fil du voyage.",
    "route": "Delhi · Mandawa · Bikaner · Bikaner ou environs · Jodhpur · Ranakpur · Udaipur · Jaipur · Agra",
    "desc": "Le programme ci-dessous est une proposition à personnaliser. Les horaires, les prestations et les visites seront précisés avant confirmation."
  },
  "circuit_rajasthan_rythme": {
    "eyebrow": "LE RYTHME DE CE PARCOURS",
    "title": "Les palais, les villes et les villages",
    "desc1": "Privilégier les visites aux heures les plus agréables et équilibrer les étapes culturelles avec des pauses. Le Rajasthan se découvre aussi entre deux monuments.",
    "desc2": "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
  },
  "circuit_rajasthan_reading_advice": {
    "eyebrow": "POUR PRÉPARER CE PARCOURS",
    "desc": "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.",
    "link1Text": "Choisir la saison",
    "link2Text": "Comprendre l’accompagnement",
    "link3Text": "Préparer le départ"
  },
  "circuit_rajasthan_programme": {
    "eyebrow": "VOTRE VOYAGE, JOUR APRÈS JOUR",
    "title": "Le programme, jour par jour.",
    "ctaText": "PERSONNALISER CE PARCOURS",
    "ctaLink": "/creer-mon-voyage",
    "days": [
      {
        "dayNumber": "01",
        "title": "Arrivée à Delhi",
        "desc": "Accueil à l’aéroport, transfert et installation. Une première promenade peut être prévue selon l’heure d’arrivée.",
        "night": "Nuit : Delhi"
      },
      {
        "dayNumber": "02",
        "title": "Les visages de Delhi",
        "desc": "Découvrez Old Delhi et les grands monuments de la capitale, avec des pauses pour prendre vos premiers repères.",
        "night": "Nuit : Delhi"
      },
      {
        "dayNumber": "03",
        "title": "Delhi  Mandawa",
        "desc": "Route vers le Shekhawati et découverte des anciennes demeures marchandes de Mandawa, de leurs fresques et de leurs cours.",
        "night": "Nuit : Mandawa"
      },
      {
        "dayNumber": "04",
        "title": "Mandawa  Bikaner",
        "desc": "Rejoignez Bikaner. Une première découverte de la vieille ville laisse place à la vie locale et aux marchés.",
        "night": "Nuit : Bikaner"
      },
      {
        "dayNumber": "05",
        "title": "Bikaner et ses environs",
        "desc": "Visite du fort Junagarh puis découverte des paysages et villages des environs. Une soirée dans le désert peut être ajoutée.",
        "night": "Nuit : Bikaner ou environs"
      },
      {
        "dayNumber": "06",
        "title": "Bikaner  Jodhpur",
        "desc": "Route vers Jodhpur. Installation et premières impressions de la ville bleue, au rythme de votre arrivée.",
        "night": "Nuit : Jodhpur"
      },
      {
        "dayNumber": "07",
        "title": "Jodhpur",
        "desc": "Découvrez Mehrangarh et les ruelles de la vieille ville. Une rencontre dans les environs peut compléter la journée.",
        "night": "Nuit : Jodhpur"
      },
      {
        "dayNumber": "08",
        "title": "Jodhpur  Ranakpur",
        "desc": "Traversez les paysages des Aravalli et découvrez le temple jaïn de Ranakpur selon ses horaires d’accès.",
        "night": "Nuit : Ranakpur"
      },
      {
        "dayNumber": "09",
        "title": "Ranakpur  Udaipur",
        "desc": "Route vers Udaipur, installation puis promenade dans les rues qui bordent le lac Pichola.",
        "night": "Nuit : Udaipur"
      },
      {
        "dayNumber": "10",
        "title": "Udaipur",
        "desc": "City Palace, ateliers et temps libre. Une balade sur le lac peut être organisée lorsque les conditions le permettent.",
        "night": "Nuit : Udaipur"
      },
      {
        "dayNumber": "11",
        "title": "Udaipur  Jaipur",
        "desc": "Journée de route avec des pauses adaptées. Installation à Jaipur et soirée libre.",
        "night": "Nuit : Jaipur"
      },
      {
        "dayNumber": "12",
        "title": "Jaipur",
        "desc": "Fort d’Amber, palais, bazars et façade du Hawa Mahal. Découvrez un savoir-faire local selon vos envies.",
        "night": "Nuit : Jaipur"
      },
      {
        "dayNumber": "13",
        "title": "Jaipur  Agra",
        "desc": "Route vers Agra. Une visite de Fatehpur Sikri peut être intégrée selon le rythme choisi.",
        "night": "Nuit : Agra"
      },
      {
        "dayNumber": "14",
        "title": "Le Taj Mahal  Delhi",
        "desc": "Découvrez le Taj Mahal, hors vendredi, puis retour vers Delhi. Dernière soirée dans la capitale.",
        "night": "Nuit : Delhi"
      },
      {
        "dayNumber": "15",
        "title": "Départ de Delhi",
        "desc": "Transfert vers l’aéroport en fonction de vos horaires.",
        "night": "Fin du voyage"
      }
    ]
  },
  "circuit_rajasthan_theme_advice": {},
  "circuit_rajasthan_theme_programme": {},
  "circuit_rajasthan_theme_organisation": {},
  "circuit_rajasthan_theme_cta": {},
  "circuit_rajasthan_theme_why_indeora": {},
  "circuit_rajasthan_rural_hero": {
    "eyebrow": "VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE",
    "title": "Le Rajasthan, à hauteur de village",
    "desc": "Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.",
    "image": "/jaipur-opt-1600.webp",
    "imageAlt": "Le Rajasthan, à hauteur de village"
  },
  "circuit_rajasthan_rural_facts": {
    "dureeLabel": "RYTHME",
    "dureeValue": "18 jours suggérés",
    "faconLabel": "PARCOURS",
    "faconValue": "Delhi · Mandawa · Raisar · Phalodi · Bishnoi · Ranakpur · Udaipur · Bundi · Ranthambore · Jaipur · Agra",
    "equipeLabel": "FORMULE",
    "equipeValue": "Sur mesure · devis personnalisé"
  },
  "page_inde_du_sud_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Destinations",
    "breadcrumbText": "Inde du Sud",
    "image": "/kerala-opt-1600.webp",
    "imageAlt": "L’Inde des eaux et des temples.",
    "eyebrow": "DESTINATION · Tamil Nadu · Kerala · Karnataka",
    "title": "L’Inde des eaux et des temples.",
    "desc": "Au Sud, les cultures et les paysages changent d’une étape à l’autre. Temples vivants, maisons de caractère, collines et backwaters invitent à varier les découvertes."
  },
  "page_inde_du_sud_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_inde_du_sud_region": {
    "title": "Plusieurs cultures, une péninsule à explorer.",
    "image": "",
    "imageAlt": "",
    "caption": "",
    "desc1": "L’Inde du Sud n’est pas un seul État ni une culture uniforme. Elle comprend notamment le Tamil Nadu, le Kerala, le Karnataka, l’Andhra Pradesh et le Telangana, ainsi que des territoires comme Puducherry. Nos deux idées de voyage se concentrent sur le Tamil Nadu, le Kerala et le Karnataka : trois ensembles qui se complètent, mais demandent de faire des choix.",
    "desc2": "On vient y découvrir des temples encore fréquentés, des villes marchandes, des paysages tropicaux et des traditions artistiques. Le voyage peut associer patrimoine et repos : une visite de temple, un marché de fleurs, une promenade dans les collines, puis quelques jours au bord des eaux. Cette diversité convient à ceux qui veulent comprendre la vie quotidienne autant que voir de grands monuments."
  },
  "page_inde_du_sud_geographie": {
    "title": "Situer le Tamil Nadu, le Kerala et le Karnataka.",
    "image": "/south-reference-opt-942.webp",
    "imageAlt": "Canaux et végétation tropicale dans les backwaters du Kerala.",
    "caption": "Canaux et végétation tropicale dans les backwaters du Kerala.",
    "desc1": "Le Tamil Nadu couvre environ 130 058 km² et a pour capitale Chennai. Il est voisin de l’Andhra Pradesh, du Karnataka et du Kerala. Son littoral s’ouvre sur le golfe du Bengale ; plusieurs enclaves du territoire de Puducherry se trouvent le long de cette côte. Plaines agricoles, villes de temples et reliefs des Ghats occidentaux composent des paysages contrastés.",
    "desc2": "Le Kerala, dont la capitale est Thiruvananthapuram, couvre environ 38 863 km². Il s’étire entre la mer d’Arabie et les Ghats occidentaux, à côté du Karnataka et du Tamil Nadu ; l’enclave de Mahé appartient à Puducherry. Les backwaters sont un réseau de lacs, lagunes et canaux, et non une rivière unique. Les collines intérieures offrent une ambiance différente de celle du littoral.",
    "desc3": "Le Karnataka s’étend sur environ 191 791 km², avec Bengaluru pour capitale. Il touche le Maharashtra, Goa, le Telangana, l’Andhra Pradesh, le Tamil Nadu et le Kerala. Son territoire relie le plateau du Deccan aux Ghats occidentaux et à la mer d’Arabie. Goa peut prolonger un itinéraire, mais c’est un autre État. Les distances entre Chennai, Kochi, Mysuru et Hampi demandent un parcours réaliste."
  },
  "page_inde_du_sud_reperes": {
    "title": "Pour approfondir votre découverte.",
    "desc": "Ces repères s’appuient notamment sur les organismes publics du tourisme et du patrimoine. Les accès, les horaires et les conditions saisonnières sont vérifiés pour votre parcours.",
    "links": [
      {
        "label": "Tamil Nadu : géographie",
        "url": "https://www.tamilnadutourism.tn.gov.in/plan-your-trip/tamil-nadu-at-a-glance",
        "external": true
      },
      {
        "label": "Kerala : repères géographiques",
        "url": "https://keralahouse.kerala.gov.in/about-the-state-of-kerala",
        "external": true
      },
      {
        "label": "Karnataka : territoire",
        "url": "https://kla.kar.nic.in/council/karnataka.htm",
        "external": true
      },
      {
        "label": "Tamil Nadu : patrimoine",
        "url": "https://www.incredibleindia.gov.in/en/tamil-nadu",
        "external": true
      },
      {
        "label": "Kerala : découvertes",
        "url": "https://www.incredibleindia.gov.in/en/kerala",
        "external": true
      },
      {
        "label": "Karnataka : découvertes",
        "url": "https://www.incredibleindia.gov.in/en/karnataka",
        "external": true
      },
      {
        "label": "Quand partir en Inde ?",
        "url": "/quand-partir-inde",
        "external": false
      },
      {
        "label": "Conseils pratiques pour votre voyage",
        "url": "/conseils-pratiques",
        "external": false
      }
    ]
  },
  "page_inde_du_sud_histoire": {
    "title": "Des royaumes, des ports et des échanges.",
    "image": "/destination-hampi-1200.webp",
    "imageAlt": "Le patrimoine de Vijayanagara à Hampi, au Karnataka.",
    "caption": "Le patrimoine de Vijayanagara à Hampi, au Karnataka.",
    "creditText": "Photo : Apadegal · CC BY-SA 3.0 · recadrage à l’affichage",
    "creditLink": "https://commons.wikimedia.org/wiki/File:Hampi_chariot.jpg",
    "desc1": "Les anciens royaumes tamouls, notamment les Chera, Chola et Pandya, ont développé commerce, littérature et traditions religieuses. Les Pallava ont laissé à Mamallapuram des monuments sculptés ; les Chola ont édifié de grands temples, dont celui de Brihadishvara à Thanjavur. Ces lieux ne sont pas seulement des vestiges : plusieurs restent au cœur de pratiques vivantes.",
    "desc2": "Au Karnataka, les Chalukya et les Hoysala ont marqué l’architecture de temples. Plus tard, Vijayanagara développe une capitale dont Hampi conserve des vestiges spectaculaires. Mysuru raconte une autre histoire, liée à la dynastie Wodeyar et aux transformations politiques du sud du Deccan. Ces périodes expliquent pourquoi les monuments changent autant d’une région à l’autre.",
    "desc3": "Sur la côte du Kerala, le commerce des épices a relié depuis longtemps l’Inde à des partenaires de l’océan Indien. Les présences juive, chrétienne et musulmane, puis les puissances européennes, ont laissé des traces dans les ports et les quartiers de Kochi. Puducherry porte un héritage français, au sein d’une ville profondément tamoule. Le voyage gagne à croiser ces histoires plutôt qu’à considérer le Sud comme un simple paysage exotique."
  },
  "page_inde_du_sud_lieux": {
    "title": "Que voir, ville par ville ?",
    "image": "",
    "imageAlt": "",
    "caption": "",
    "city1_title": "Chennai et Mamallapuram : une première lecture du pays tamoul.",
    "city1_desc": "Chennai permet d’approcher les quartiers anciens, le temple Kapaleeshwarar et la vie culturelle de la capitale. À Mamallapuram, le temple du Rivage, les rathas et les reliefs sculptés illustrent l’art pallava. Les ateliers de sculpture rappellent que le travail de la pierre se poursuit. Une étape calme facilite un début de voyage plus doux après l’arrivée.",
    "city2_title": "Puducherry : deux héritages dans une même ville.",
    "city2_desc": "Les rues de l’ancien quartier français contrastent avec les marchés et les maisons du quartier tamoul. On peut parcourir le bord de mer, visiter des lieux liés à Sri Aurobindo et découvrir la cuisine locale. Auroville est une communauté distincte, située à proximité : ses modalités de visite se préparent. Il vaut mieux garder du temps pour marcher que réduire l’étape à quelques façades.",
    "city3_title": "Thanjavur, Darasuram et Kumbakonam : les temples chola.",
    "city3_desc": "Le temple Brihadishvara à Thanjavur aide à comprendre l’ampleur des constructions chola. Darasuram permet une lecture plus intime des sculptures. Kumbakonam et ses environs mêlent temples, rues commerçantes et artisanat ; Swamimalai est connu pour la fonte de bronzes à la cire perdue. Un guide donne des clés sur les images et les usages, sans demander de tout retenir.",
    "city4_title": "Chettinad et Madurai : maisons marchandes et ville de pèlerinage.",
    "city4_desc": "Le Chettinad conserve de grandes demeures liées aux familles commerçantes chettiars et une cuisine particulière. À Madurai, le temple Meenakshi structure la ville et la vie de ses quartiers. Les marchés, les fleurs et les repas du matin complètent la visite. Certains espaces religieux sont réservés ; les conditions d’accès et les règles de photographie se respectent.",
    "city5_title": "Kochi : un port, plusieurs mémoires.",
    "city5_desc": "Fort Kochi et Mattancherry permettent de relier commerce, architecture et traditions religieuses. Les filets de pêche, le palais de Mattancherry et le quartier de la synagogue constituent des repères. Une représentation de kathakali peut faire découvrir gestes, maquillage et récit, à condition de choisir un format expliqué. Les cafés et les petites galeries ajoutent une lecture contemporaine de la ville.",
    "city6_title": "Munnar, Thekkady et les backwaters : changer de rythme.",
    "city6_desc": "Munnar ouvre sur les plantations de thé et les reliefs. Thekkady permet d’approcher les épices et, selon les activités ouvertes, les milieux naturels de Periyar. Alappuzha et Kumarakom donnent accès aux backwaters : une petite embarcation ou une nuit sur un bateau proposent des expériences différentes. Marari convient à une pause côtière ; la mer et les courants déterminent les possibilités de baignade.",
    "city7_title": "Bengaluru, Mysuru, Coorg et Hampi : le Karnataka en plusieurs temps.",
    "city7_desc": "Bengaluru associe jardins, marchés et vie urbaine. Mysuru est connue pour son palais et le marché Devaraja ; Coorg pour ses paysages et ses plantations de café. Hampi révèle l’ancienne capitale de Vijayanagara, au milieu des rochers et des cultures. Belur et Halebidu peuvent compléter un parcours d’architecture. L’ensemble demande plusieurs étapes : une carte ne montre pas toujours le temps de route.",
    "city8_title": "",
    "city8_desc": ""
  },
  "page_inde_du_sud_saveurs": {
    "title": "Goûter le Sud, sans le réduire au dosa.",
    "image": "/uploads/1793956072702-ChatGPT_Image_Aug_5__2026__04_10_21_PM.png",
    "imageAlt": "Sadya végétarien du Kerala, servi sur une feuille de bananier.",
    "caption": "Sadya végétarien du Kerala, servi sur une feuille de bananier.",
    "creditText": "Photo : Joelgeorge181 · CC BY-SA 4.0 · format WebP",
    "creditLink": "https://commons.wikimedia.org/wiki/File:Kerala_sadhya.jpg",
    "desc1": "Les idlis, dosas, sambars et chutneys constituent de bons premiers repères, mais les recettes changent d’un État à l’autre. Au Tamil Nadu, découvrez un repas de riz et de légumes, le café filtre et les épices du Chettinad. Au Kerala, noix de coco, poissons et épices occupent une place importante ; les appams, le puttu ou une sadya végétarienne montrent d’autres textures et manières de servir.",
    "desc2": "Au Karnataka, les cuisines de Mysuru, de la côte et de Coorg diffèrent. Le bisi bele bath, les dosas et le Mysore pak peuvent ouvrir la découverte. Un marché ou un atelier de cuisine aide à comprendre les ingrédients. Un repas sur feuille de bananier est une expérience à expliquer, pas une obligation de manger à la main. Les choix végétariens sont nombreux ; les allergies se signalent à l’avance."
  },
  "page_inde_du_sud_vie_locale": {
    "title": "Observer, apprendre et rencontrer..",
    "image1": "/artisan-reference-opt-946.webp",
    "image1Alt": "L’impression au tampon : comprendre un savoir-faire par le geste.",
    "caption1": "L’impression au tampon : comprendre un savoir-faire par le geste.",
    "image2": "/holi-opt-1600.webp",
    "image2Alt": "Holi : un moment de fête, de couleurs et de rencontres.",
    "caption2": "Holi : un moment de fête, de couleurs et de rencontres.",
    "desc1": "Le bharatanatyam et la musique carnatique appartiennent à de riches traditions du pays tamoul ; le kathakali est associé au Kerala. Les bronziers, tisserands, sculpteurs et fabricants de carreaux transmettent aussi des savoir-faire. Un atelier doit laisser les artisans travailler et rémunérer correctement leur temps. Dans les villages des backwaters, la pêche, les déplacements et l’agriculture font partie d’une vie quotidienne réelle.",
    "desc2": "Le tamoul, le malayalam et le kannada sont trois langues différentes. Les usages religieux et les cuisines le sont également. Dans les temples, prévoyez une tenue couvrante, retirez vos chaussures lorsque c’est demandé et suivez les règles propres à chaque lieu. Pongal et Onam permettent d’approcher des traditions de récolte et de célébration, si les dates de votre séjour correspondent."
  },
  "page_inde_du_sud_preparer": {
    "title": "Quelle saison, quelle durée ?",
    "desc1": "Le Sud a plusieurs régimes de pluie. Le Kerala et la côte occidentale reçoivent une grande partie de la mousson du sud-ouest entre juin et septembre. Le Tamil Nadu peut connaître de fortes pluies pendant la mousson du nord-est, surtout en octobre et novembre. Décembre à mars est souvent adapté à de nombreux parcours, avec des nuances selon les côtes, les reliefs et les activités.",
    "desc2": "Pour environ douze jours, choisissez un fil conducteur : du Tamil Nadu au Kerala, ou un parcours au Karnataka. Pour combiner les trois États sans multiplier les longues journées, davantage de temps est préférable. Un séjour ayurvédique demande une organisation spécifique et ne se confond pas avec une simple pause de bien-être. Nous ajustons les étapes aux distances, à la chaleur et au temps que vous souhaitez consacrer aux rencontres."
  },
  "circuit_parfums_sud_hero": {
    "eyebrow": "TAMIL NADU & KERALA · NATURE & CULTURE",
    "title": "Les parfums\ndu Sud.",
    "desc": "Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape.",
    "image": "/south-reference-opt-942.webp",
    "imageAlt": "Paysages et patrimoine de l’Inde"
  },
  "circuit_parfums_sud_theme_hero": {},
  "circuit_parfums_sud_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "circuit_parfums_sud_theme_postage": {},
  "circuit_parfums_sud_facts": {
    "dureeLabel": "DURÉE SUGGÉRÉE",
    "dureeValue": "12 jours / 11 nuits",
    "faconLabel": "LA FAÇON DE VOYAGER",
    "faconValue": "Privé · Sur mesure",
    "equipeLabel": "VOTRE ÉQUIPE",
    "equipeValue": "Accompagnement francophone"
  },
  "circuit_parfums_sud_theme_facts": {},
  "circuit_parfums_sud_chapters": {
    "link1": "L’essentiel",
    "link2": "Le parcours détaillé",
    "link3": "Votre confort",
    "link4": "D’autres idées de voyage",
    "link5": "Personnaliser ce voyage"
  },
  "circuit_parfums_sud_theme_chapters": {},
  "circuit_parfums_sud_highlights": {
    "eyebrow": "LES MOMENTS DU VOYAGE",
    "title": "Ce qui donne son caractère au parcours.",
    "item1Number": "01",
    "item1Text": "Les temples et les rues du Tamil Nadu",
    "item2Number": "02",
    "item2Text": "Les maisons du Chettinad",
    "item3Number": "03",
    "item3Text": "Les collines de Thekkady et les backwaters"
  },
  "circuit_parfums_sud_theme_highlights": {},
  "circuit_parfums_sud_fil_voyage": {
    "title": "Le fil du voyage.",
    "route": "Mahabalipuram · Pondichéry · Swamimalai · Chettinad · Madurai · Thekkady · Houseboat · Kochi",
    "desc": "Le programme ci-dessous est une proposition à personnaliser. Les horaires, les prestations et les visites seront précisés avant confirmation."
  },
  "circuit_parfums_sud_theme_fil_voyage": {},
  "circuit_parfums_sud_rythme": {
    "eyebrow": "LE RYTHME DE CE PARCOURS",
    "title": "Le pays tamoul et les backwaters",
    "desc1": "Prévoir des tenues adaptées aux lieux de culte et laisser de la place à la chaleur, aux marchés et aux pauses. La navigation est organisée selon les prestations retenues.",
    "desc2": "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
  },
  "circuit_parfums_sud_theme_rythme": {},
  "circuit_parfums_sud_reading_advice": {
    "eyebrow": "POUR PRÉPARER CE PARCOURS",
    "desc": "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.",
    "link1Text": "Choisir la saison",
    "link2Text": "Comprendre l’accompagnement",
    "link3Text": "Préparer le départ"
  },
  "circuit_parfums_sud_theme_reading_advice": {},
  "circuit_parfums_sud_programme": {
    "eyebrow": "VOTRE VOYAGE, JOUR APRÈS JOUR",
    "title": "Le programme, jour par jour.",
    "ctaText": "PERSONNALISER CE PARCOURS",
    "ctaLink": "/creer-mon-voyage",
    "days": [
      {
        "dayNumber": "01",
        "title": "Chennai  Mahabalipuram",
        "desc": "Accueil puis route vers Mahabalipuram. Installation et découverte du littoral selon votre arrivée.",
        "night": "Nuit : Mahabalipuram"
      },
      {
        "dayNumber": "02",
        "title": "Mahabalipuram  Pondichéry",
        "desc": "Découvrez les monuments sculptés puis rejoignez Pondichéry pour une première promenade.",
        "night": "Nuit : Pondichéry"
      },
      {
        "dayNumber": "03",
        "title": "Pondichéry & Auroville",
        "desc": "Promenade dans les quartiers de la ville. Une découverte d’Auroville peut être organisée selon les modalités de visite.",
        "night": "Nuit : Pondichéry"
      },
      {
        "dayNumber": "04",
        "title": "Pondichéry  Swamimalai",
        "desc": "Rejoignez la région de Kumbakonam. Découvrez Darasuram et un atelier selon les disponibilités.",
        "night": "Nuit : Swamimalai"
      },
      {
        "dayNumber": "05",
        "title": "Tanjore  Chettinad",
        "desc": "Visite à Tanjore, puis route vers le Chettinad et ses maisons de caractère.",
        "night": "Nuit : Chettinad"
      },
      {
        "dayNumber": "06",
        "title": "Chettinad  Madurai",
        "desc": "Prenez le temps d’une découverte locale avant de rejoindre Madurai.",
        "night": "Nuit : Madurai"
      },
      {
        "dayNumber": "07",
        "title": "Madurai  Thekkady",
        "desc": "Découvrez Madurai selon les conditions d’accès, puis traversez les paysages des Ghâts occidentaux.",
        "night": "Nuit : Thekkady"
      },
      {
        "dayNumber": "08",
        "title": "Thekkady",
        "desc": "Une journée pour une promenade, une découverte des épices ou une activité à choisir ensemble.",
        "night": "Nuit : Thekkady"
      },
      {
        "dayNumber": "09",
        "title": "Thekkady  Backwaters",
        "desc": "Descente vers les backwaters. Installation sur un houseboat privé, avec navigation selon les conditions locales.",
        "night": "Nuit : Houseboat"
      },
      {
        "dayNumber": "10",
        "title": "Backwaters  Kochi",
        "desc": "Débarquement et route vers Kochi. Première promenade dans les quartiers historiques.",
        "night": "Nuit : Kochi"
      },
      {
        "dayNumber": "11",
        "title": "Kochi",
        "desc": "Découvrez les héritages de la ville, ses rues et ses ateliers. Gardez du temps pour une pause au bord de l’eau.",
        "night": "Nuit : Kochi"
      },
      {
        "dayNumber": "12",
        "title": "Départ de Kochi",
        "desc": "Transfert à l’aéroport selon votre vol.",
        "night": "Fin du voyage"
      }
    ]
  },
  "circuit_parfums_sud_theme_programme": {},
  "circuit_parfums_sud_organisation": {
    "title": "Hébergements, visites et organisation.",
    "desc1": "Hôtels de caractère, véhicule privé, guides et activités : nous composons la formule selon vos goûts et votre budget. Les repas, les entrées et les prestations incluses seront détaillés dans le devis.",
    "desc2": "Les journées peuvent être allégées, prolongées ou réorganisées. Nous tenons compte des contraintes de visite et des temps de trajet avant de finaliser le parcours."
  },
  "circuit_parfums_sud_theme_organisation": {},
  "circuit_parfums_sud_logistics": {
    "card1Eyebrow": "HÉBERGEMENTS",
    "card1Title": "Des adresses à votre image.",
    "card1Desc": "Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.",
    "card2Eyebrow": "ACCOMPAGNEMENT",
    "card2Title": "La bonne présence.",
    "card2Desc": "Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.",
    "card3Eyebrow": "BUDGET & PRESTATIONS",
    "card3Title": "Une proposition détaillée.",
    "card3Desc": "Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation."
  },
  "circuit_parfums_sud_theme_logistics": {
    "section": {
      "backgroundColor": "#30332f",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "gap": "27px",
      "width": "100%"
    },
    "card": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px"
    },
    "eyebrow": {
      "color": "#ecc68d",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0 0 14px",
      "padding": "0px"
    },
    "title": {
      "color": "#fff7e8",
      "backgroundColor": "",
      "fontSize": "27px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "letterSpacing": "normal",
      "lineHeight": "1.25",
      "margin": "0 0 10px",
      "padding": "0px"
    },
    "desc": {
      "color": "#f4ebe5",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.8",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_parfums_sud_faq": {
    "eyebrow": "AVANT DE CHOISIR",
    "title": "Questions pour préparer ce voyage.",
    "bottomLinkText": "Toutes les questions fréquentes →",
    "bottomLinkUrl": "/faq",
    "items": [
      {
        "question": "Peut-on modifier les étapes et la durée ?",
        "answer": "Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours."
      },
      {
        "question": "Comment choisir nos hébergements ?",
        "answer": "Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation."
      },
      {
        "question": "Comment connaître le prix et les prestations ?",
        "answer": "Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément."
      }
    ]
  },
  "circuit_parfums_sud_theme_faq": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "48px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%"
    },
    "eyebrow": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.6px",
      "lineHeight": "1.75",
      "margin": "0 0 10px",
      "padding": "0px"
    },
    "title": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "40px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "letterSpacing": "normal",
      "lineHeight": "1.2",
      "margin": "0 0 25px",
      "padding": "0px"
    },
    "item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "18px 0",
      "border": "0px",
      "borderBottom": "1px solid #d8d5c9",
      "borderRadius": "0px"
    },
    "question": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "answer": {
      "color": "#424e46",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "18px 0 0",
      "padding": "0px"
    },
    "linkWrap": {
      "backgroundColor": "transparent",
      "margin": "25px 0 0",
      "padding": "0px",
      "textAlign": "left"
    },
    "bottomLink": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "500",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_parfums_sud_related_journeys": {
    "eyebrow": "PROLONGER L’INSPIRATION",
    "title": "D’autres itinéraires à découvrir.",
    "allLinkText": "Toute notre collection →",
    "allLinkUrl": "/voyages",
    "journeys": [
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Karnataka, terres de royaumes",
        "desc": "Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.",
        "image": "/artisan-reference-opt-946.webp",
        "link": "/karnataka",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Kerala, prendre soin autrement",
        "desc": "Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer.",
        "image": "/kerala-original-opt-770.webp",
        "link": "/kerala-bien-etre",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "De palais en villages.",
        "desc": "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
        "image": "/jaipur-opt-960.webp",
        "link": "/rajasthan",
        "linkText": "Découvrir le parcours →"
      }
    ]
  },
  "circuit_parfums_sud_theme_related_journeys": {
    "section": {
      "backgroundColor": "#fbfaf7",
      "margin": "0px",
      "padding": "48px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0 0 30px",
      "padding": "0px",
      "gap": "20px"
    },
    "headerEyebrow": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.6px",
      "lineHeight": "1.75",
      "margin": "0px",
      "padding": "0px"
    },
    "headerTitle": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "40px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "letterSpacing": "normal",
      "lineHeight": "1.2",
      "margin": "0px",
      "padding": "0px"
    },
    "headerLink": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "500",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "grid": {
      "gap": "28px",
      "margin": "0px",
      "padding": "0px"
    },
    "card": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px"
    },
    "image": {
      "width": "100%",
      "height": "240px",
      "objectFit": "cover",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "cardContent": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "22px 0 28px"
    },
    "cardEyebrow": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.3px",
      "lineHeight": "1.6",
      "margin": "0 0 10px",
      "padding": "0px"
    },
    "cardTitle": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "29px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "letterSpacing": "normal",
      "lineHeight": "1.2",
      "margin": "15px 0",
      "padding": "0px"
    },
    "cardDesc": {
      "color": "#424e46",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.8",
      "margin": "0 0 12px",
      "padding": "0px"
    },
    "cardLink": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "500",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_parfums_sud_cta": {
    "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
    "title": "Ce voyage peut devenir le vôtre.",
    "desc": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
    "buttonText": "PARLONS DE VOTRE VOYAGE",
    "buttonLink": "/creer-mon-voyage"
  },
  "circuit_parfums_sud_theme_cta": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "70px 7% 80px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "textAlign": "center"
    },
    "eyebrow": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "center",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "title": {
      "color": "#292d2b",
      "backgroundColor": "",
      "fontSize": "48px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "center",
      "letterSpacing": "normal",
      "lineHeight": "1.2",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "desc": {
      "color": "#424e46",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 auto 30px",
      "padding": "0px"
    },
    "button": {
      "color": "#ffffff",
      "backgroundColor": "#c09b65",
      "fontSize": "13px",
      "fontWeight": "500",
      "fontFamily": "'DM Sans', sans-serif",
      "letterSpacing": "0.8px",
      "lineHeight": "1.6",
      "margin": "0 auto",
      "padding": "14px 34px",
      "border": "0px",
      "borderRadius": "0px"
    }
  },
  "circuit_parfums_sud_why_indeora": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title": "Pourquoi voyager ",
    "titleHighlight": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "features": [
      {
        "title": "Experts locaux",
        "desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
        "illustrationClass": "why-illustration-1",
        "icon": "/why-icon-local.svg"
      },
      {
        "title": "Voyages sur mesure",
        "desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
        "illustrationClass": "why-illustration-2",
        "icon": "/why-icon-tailored.svg"
      },
      {
        "title": "Guides privés",
        "desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
        "illustrationClass": "why-illustration-3",
        "icon": "/why-icon-guides.svg"
      },
      {
        "title": "Assistance voyage 24h/24 et 7j/7",
        "desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
        "illustrationClass": "why-illustration-4",
        "icon": "/why-icon-assistance.svg"
      }
    ]
  },
  "circuit_parfums_sud_theme_why_indeora": {},
  "circuit_parfums_sud_theme_advice": {},
  "circuit_karnataka_hero": {
    "eyebrow": "VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE",
    "title": "Le Karnataka,\nterres de royaumes",
    "desc": "Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.",
    "image": "/hero-reference-opt-1600.webp",
    "imageAlt": "Paysages et patrimoine de l’Inde"
  },
  "circuit_karnataka_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "circuit_karnataka_facts": {
    "dureeLabel": "RYTHME",
    "dureeValue": "Durée à ajuster",
    "faconLabel": "PARCOURS",
    "faconValue": "Bengaluru · Mysore · Coorg · Hampi · Goa",
    "equipeLabel": "FORMULE",
    "equipeValue": "Sur mesure · devis personnalisé",
    "item1Label": "RYTHME",
    "item1Value": "Durée à ajuster",
    "item2Label": "PARCOURS",
    "item2Value": "Bengaluru · Mysore · Coorg · Hampi · Goa",
    "item3Label": "FORMULE",
    "item3Value": "Sur mesure · devis personnalisé"
  },
  "circuit_karnataka_chapters": {
    "link1Text": "L’essentiel",
    "link1Url": "#moments",
    "link2Text": "Le parcours détaillé",
    "link2Url": "#programme",
    "link3Text": "Votre confort",
    "link3Url": "#organisation",
    "link4Text": "D’autres idées de voyage",
    "link4Url": "#autres-voyages",
    "link5Text": "Personnaliser ce voyage",
    "link5Url": "/creer-mon-voyage?envie=karnataka"
  },
  "circuit_karnataka_highlights": {
    "eyebrow": "LES MOMENTS DU VOYAGE",
    "title": "Ce qui donne \nson caractère au parcours.",
    "highlight1Num": "01",
    "highlight1Title": "Les marchés et le patrimoine de Mysore",
    "highlight2Num": "02",
    "highlight2Title": "Les caféiers de Coorg",
    "highlight3Num": "03",
    "highlight3Title": "Les paysages de granit de Hampi"
  },
  "circuit_karnataka_fil_voyage": {
    "title": "L’esprit du voyage.",
    "desc1": "Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.",
    "desc2": "Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues."
  },
  "circuit_karnataka_rythme": {
    "eyebrow": "LE RYTHME DE CE PARCOURS",
    "title": "Des royaumes aux rivages",
    "desc1": "Mysore, Coorg et Hampi méritent du temps. Nous discutons des longues liaisons pour éviter de réduire le voyage à une succession de routes ; une étape intermédiaire peut être proposée.",
    "desc2": "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
  },
  "circuit_karnataka_reading_advice": {
    "eyebrow": "POUR PRÉPARER CE PARCOURS",
    "desc": "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.",
    "link1Text": "Choisir la saison",
    "link1Url": "/quand-partir-inde",
    "link2Text": "Comprendre l’accompagnement",
    "link2Url": "/voyage-chauffeur",
    "link3Text": "Préparer le départ",
    "link3Url": "/conseils-pratiques"
  },
  "circuit_karnataka_programme": {
    "eyebrow": "LES GRANDES ÉTAPES",
    "title": "Un fil conducteur. Votre liberté.",
    "description": "Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.",
    "ctaText": "",
    "ctaLink": "",
    "days": [
      {
        "dayNumber": "01",
        "title": "Bengaluru & Mysore",
        "desc": "Commencer à Bengaluru et rejoindre Mysore, ses marchés et son patrimoine royal."
      },
      {
        "dayNumber": "02",
        "title": "Les collines de Coorg",
        "desc": "Prévoir une halte dans les plantations et adapter les promenades au climat et à vos envies."
      },
      {
        "dayNumber": "03",
        "title": "Hampi",
        "desc": "Consacrer du temps aux vestiges et aux paysages de l’ancienne capitale. Les distances depuis Coorg demandent une étape de liaison ou un programme allongé."
      },
      {
        "dayNumber": "04",
        "title": "Vers Goa",
        "desc": "Rejoindre Goa pour le départ ou quelques jours au bord de la mer. Nous précisons le transport et les temps de route avant validation."
      }
    ]
  },
  "circuit_karnataka_organisation": {
    "title": "Ce que nous choisissons ensemble.",
    "desc1": "Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.",
    "desc2": "Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite."
  },
  "circuit_karnataka_logistics": {
    "card1Eyebrow": "HÉBERGEMENTS",
    "card1Title": "Des adresses à votre image.",
    "card1Desc": "Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.",
    "card2Eyebrow": "ACCOMPAGNEMENT",
    "card2Title": "La bonne présence.",
    "card2Desc": "Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.",
    "card3Eyebrow": "BUDGET & PRESTATIONS",
    "card3Title": "Une proposition détaillée.",
    "card3Desc": "Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation."
  },
  "circuit_karnataka_faq": {
    "eyebrow": "AVANT DE CHOISIR",
    "title": "Questions pour préparer ce voyage.",
    "bottomLinkText": "Toutes les questions fréquentes →",
    "bottomLinkUrl": "/faq",
    "items": [
      {
        "question": "Peut-on modifier les étapes et la durée ?",
        "answer": "Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours."
      },
      {
        "question": "Comment choisir nos hébergements ?",
        "answer": "Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation."
      },
      {
        "question": "Comment connaître le prix et les prestations ?",
        "answer": "Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément."
      }
    ]
  },
  "circuit_karnataka_related_journeys": {
    "eyebrow": "PROLONGER L’INSPIRATION",
    "title": "D’autres itinéraires à découvrir.",
    "allLinkText": "Toute notre collection →",
    "allLinkUrl": "/voyages",
    "journeys": [
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Karnataka, terres de royaumes",
        "desc": "Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.",
        "image": "/artisan-reference-opt-946.webp",
        "link": "/karnataka",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Kerala, prendre soin autrement",
        "desc": "Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer.",
        "image": "/kerala-original-opt-770.webp",
        "link": "/kerala-bien-etre",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "De palais en villages.",
        "desc": "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
        "image": "/jaipur-opt-960.webp",
        "link": "/rajasthan",
        "linkText": "Découvrir le parcours →"
      }
    ]
  },
  "circuit_karnataka_cta": {
    "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
    "title": "Et si nous en parlions ?",
    "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    "buttonText": "Créons votre voyage",
    "buttonLink": "/creer-mon-voyage?envie=Le%20Karnataka,%20terres%20de%20royaumes"
  },
  "circuit_karnataka_why_indeora": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title": "Pourquoi voyager avec Indeora ?",
    "titleHighlight": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "features": [
      {
        "title": "Experts locaux",
        "desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
        "illustrationClass": "why-illustration-1",
        "icon": "/why-icon-local.svg"
      },
      {
        "title": "Voyages sur mesure",
        "desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
        "illustrationClass": "why-illustration-2",
        "icon": "/why-icon-tailored.svg"
      },
      {
        "title": "Guides privés",
        "desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
        "illustrationClass": "why-illustration-3",
        "icon": "/why-icon-guides.svg"
      },
      {
        "title": "Assistance voyage 24h/24 et 7j/7",
        "desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
        "illustrationClass": "why-illustration-4",
        "icon": "/why-icon-assistance.svg"
      }
    ]
  },
  "circuit_karnataka_theme_hero": {},
  "circuit_karnataka_theme_postage": {},
  "circuit_karnataka_theme_facts": {},
  "circuit_karnataka_theme_chapters": {},
  "circuit_karnataka_theme_highlights": {},
  "circuit_karnataka_theme_fil_voyage": {},
  "circuit_karnataka_theme_rythme": {},
  "circuit_karnataka_theme_advice": {},
  "circuit_karnataka_theme_programme": {},
  "circuit_karnataka_theme_organisation": {},
  "circuit_karnataka_theme_logistics": {},
  "page_himalaya_ladakh_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Destinations",
    "breadcrumbText": "Himalaya & Ladakh",
    "image": "/ladakh-opt-1600.webp",
    "imageAlt": "L’horizon prend de la hauteur.",
    "eyebrow": "DESTINATION · Ladakh · Himalaya",
    "title": "L’horizon\nprend de la hauteur.",
    "desc": "Grands espaces et monastères invitent à ralentir. Un voyage d’altitude demande du temps, une préparation individuelle et un programme adapté aux conditions."
  },
  "page_himalaya_ladakh_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_himalaya_ladakh_nav": [
    {
      "label": "La région",
      "url": "#comprendre"
    },
    {
      "label": "Géographie",
      "url": "#geographie"
    },
    {
      "label": "Histoire",
      "url": "#histoire"
    },
    {
      "label": "Lieux à visiter",
      "url": "#lieux"
    },
    {
      "label": "Saveurs",
      "url": "#saveurs"
    },
    {
      "label": "Vie locale",
      "url": "#vie-locale"
    },
    {
      "label": "Préparer le voyage",
      "url": "#preparer"
    },
    {
      "label": "Idées de voyage",
      "url": "#idees-voyage"
    }
  ],
  "page_himalaya_ladakh_region": {
    "title": "Le Ladakh, une autre manière d’habiter la montagne.",
    "image": "/ladakh-opt-1600.webp",
    "imageAlt": "Le monastère de Thiksey et les montagnes du Ladakh.",
    "caption": "Le monastère de Thiksey et les montagnes du Ladakh.",
    "desc1": "Le Ladakh est un territoire de haute altitude du nord de l’Inde. Des vallées cultivées, des montagnes minérales et des monastères composent un paysage qui surprend souvent après les villes du pays. L’eau, les saisons et les distances y déterminent fortement la vie quotidienne. Ce voyage convient aux amateurs de grands espaces, d’histoire et de rencontres, prêts à avancer lentement.",
    "desc2": "L’Himalaya est une vaste chaîne qui traverse plusieurs pays ; le Ladakh n’en représente qu’une partie. Dans nos propositions, une arrivée par la route peut aussi faire découvrir le Punjab et l’Himachal Pradesh avant Leh. Amritsar n’est pas au Ladakh, et Manali se trouve dans l’Himachal Pradesh. Comprendre ces différences aide à choisir entre une traversée et un séjour centré sur les vallées ladakhies."
  },
  "page_himalaya_ladakh_geographie": {
    "title": "Situer les vallées, l’Indus et les hauts plateaux.",
    "image": "/destination-nubra-1200.webp",
    "imageAlt": "La vallée de Nubra : reliefs minéraux et terres habitées.",
    "caption": "La vallée de Nubra : reliefs minéraux et terres habitées.",
    "creditText": "Photo : Shri 4545 · CC BY-SA 4.0 · recadrage à l’affichage",
    "creditLink": "https://commons.wikimedia.org/wiki/File:Nubra_Valley_Landscape.jpg",
    "desc1": "L’administration du Ladakh indique une superficie d’environ 59 146 km² pour le territoire qu’elle administre. Le Ladakh est un territoire de l’Union depuis le 31 octobre 2019, séparé de l’ancien État du Jammu-et-Cachemire. Il est voisin de l’Himachal Pradesh au sud et du Jammu-et-Cachemire à l’ouest ; ses zones frontalières au nord et à l’est sont sensibles et certaines limites sont disputées.",
    "desc2": "Les reliefs associent Himalaya, chaîne du Ladakh et Karakoram. L’Indus traverse le territoire et nourrit des vallées où se concentrent villages et cultures. La faible pluviométrie explique l’aspect de désert d’altitude. Les torrents issus de la fonte des neiges et les systèmes d’irrigation rendent possibles champs, vergers et jardins dans les endroits habités.",
    "desc3": "Leh se situe autour de 3 500 mètres d’altitude. La vallée de Nubra, les hauts plateaux du Changthang et le Zanskar ont chacun leurs caractéristiques. Un col élevé n’est pas une attraction à collectionner : son franchissement doit être cohérent avec l’acclimatation, les conditions et le programme. Les kilomètres donnent une idée incomplète des temps de déplacement."
  },
  "page_himalaya_ladakh_histoire": {
    "title": "Un carrefour entre vallées et routes caravanières.",
    "image": "",
    "imageAlt": "",
    "caption": "",
    "creditText": "",
    "creditLink": "",
    "desc1": "L’histoire du Ladakh s’est construite dans les échanges entre le Tibet, le Cachemire, l’Asie centrale et les régions du nord de l’Inde. Marchands, voyageurs et populations des vallées ont fait circuler marchandises, langues et pratiques religieuses. Les influences tibétaines ont profondément marqué les arts et les traditions bouddhiques, sans effacer les autres héritages locaux.",
    "desc2": "Les dynasties royales, notamment les Namgyal, ont développé palais et monastères. Le palais de Leh rappelle le rôle politique de la ville ; les grands ensembles monastiques montrent l’importance des communautés religieuses. Au XIXe siècle, la région est intégrée au royaume dogra du Jammu-et-Cachemire. L’ouverture au tourisme international en 1974 constitue ensuite une étape importante des transformations contemporaines.",
    "desc3": "Le Ladakh n’est pas exclusivement bouddhiste. Il accueille aussi d’importantes communautés musulmanes et d’autres traditions, particulièrement dans l’ouest. Leh, Kargil et les villages n’ont pas tous la même histoire ni la même vie culturelle. Une découverte attentive laisse une place à cette diversité et aux enjeux actuels : eau, agriculture, travail saisonnier et évolution du tourisme."
  },
  "page_himalaya_ladakh_lieux": {
    "title": "Les lieux qui donnent du sens au parcours.",
    "image": "",
    "imageAlt": "",
    "caption": "",
    "city1_title": "Leh : commencer doucement, puis comprendre la ville.",
    "city1_desc": "Le bazar, les ruelles anciennes et le palais permettent de prendre ses repères. On peut découvrir le patrimoine local avec un guide plutôt que multiplier les excursions dès l’arrivée. Le Shanti Stupa offre un panorama, mais les marches et l’effort s’adaptent à votre état et à votre acclimatation. Quelques jours dans la vallée de Leh donnent une meilleure entrée dans le voyage.",
    "city2_title": "Shey, Thiksey et Hemis : trois lectures du patrimoine bouddhique.",
    "city2_desc": "Shey évoque l’histoire royale ; Thiksey permet d’approcher architecture, images et organisation monastique ; Hemis est associé à une importante tradition religieuse et à un festival connu. Ces lieux abritent des communautés : les prières, les accès et la photographie obéissent à des règles. Une explication des peintures et des symboles enrichit davantage la visite qu’un passage rapide.",
    "city3_title": "Alchi, Basgo et Lamayuru : regarder les détails.",
    "city3_desc": "Alchi est particulièrement apprécié pour ses peintures anciennes et son art religieux. Basgo mêle vestiges fortifiés et patrimoine ; Lamayuru associe monastère et reliefs érodés. La vallée de l’Indus offre aussi des villages et des cultures qui permettent de comprendre l’environnement. Ces étapes peuvent constituer une découverte plus progressive avant des déplacements vers des secteurs plus élevés.",
    "city4_title": "Nubra : villages, dunes et vie agricole.",
    "city4_desc": "La vallée associe oasis, rivières, reliefs et, près de Hunder, des dunes et des chameaux de Bactriane. Diskit est un repère monastique majeur. Turtuk offre une autre approche des cultures de la vallée, lorsque l’accès est autorisé. Un séjour prend son sens dans les promenades et les échanges, avec l’accord des habitants ; il ne se résume pas à une photographie dans les dunes.",
    "city5_title": "Pangong et Tso Moriri : des lacs dans des milieux fragiles.",
    "city5_desc": "Pangong est un lac de haute altitude qui s’étend au-delà de la partie accessible côté indien. Tso Moriri se situe dans le Changthang. Lumière et couleurs changent avec la météo, mais ces étapes restent exigeantes en altitude et en distance. Hébergements, eau et gestion des déchets demandent de l’attention. L’accès dépend des autorisations et des conditions ; les deux lacs ne sont pas à ajouter systématiquement.",
    "city6_title": "Kargil et Zanskar : une autre profondeur de voyage.",
    "city6_desc": "Kargil ouvre une lecture différente du Ladakh, de ses communautés et de ses échanges. Le Zanskar propose vallées, villages et monastères, mais nécessite un programme spécifique. Les routes, les saisons et les distances peuvent rendre un court séjour trop serré. Ces régions se découvrent mieux comme un choix central que comme une extension improvisée.",
    "city7_title": "Manali et Jispa : la route est déjà un voyage.",
    "city7_desc": "Une approche depuis Manali traverse l’Himachal Pradesh et des paysages de haute montagne avant de rejoindre le Ladakh. Les nuits et les étapes doivent être étudiées avec soin. Cette liaison est saisonnière et peut subir fermetures ou retards. Une arrivée par avion à Leh constitue une autre formule ; aucune des deux ne dispense d’un temps d’acclimatation adapté.",
    "city8_title": "",
    "city8_desc": ""
  },
  "page_himalaya_ladakh_trips_header": {
    "eyebrow": "POUR IMAGINER VOTRE PARCOURS",
    "title": "Deux idées de voyage dans cette région."
  },
  "page_himalaya_ladakh_cards": [
    {
      "link": "/ladakh-route",
      "image": "/ladakh-opt-960.webp",
      "alt": "Vers le Ladakh, par la route",
      "eyebrow": "Route de montagne",
      "title": "Vers le Ladakh, par la route",
      "desc": "Amritsar, Manali et Jispa jusqu’à Leh.",
      "linkText": "Découvrir ce voyage"
    },
    {
      "link": "/ladakh-essentiel",
      "image": "/ladakh-opt-960.webp",
      "alt": "Le Ladakh, l’essentiel",
      "eyebrow": "Vallées & monastères",
      "title": "Le Ladakh, l’essentiel",
      "desc": "Leh, Nubra et Pangong, selon les conditions.",
      "linkText": "Découvrir ce voyage"
    }
  ],
  "page_himalaya_ladakh_saveurs": {
    "title": "Les saveurs des vallées.",
    "image": "/meal-himalaya-ladakh-1200.webp",
    "imageAlt": "Thukpa photographié à Leh, au Ladakh : une soupe de nouilles tibétaine partagée par les cuisines de l’Himalaya.",
    "caption": "Thukpa photographié à Leh, au Ladakh : une soupe de nouilles tibétaine partagée par les cuisines de l’Himalaya.",
    "creditText": "Photo : Ashwin Kumar · CC BY-SA 2.0 · format WebP",
    "creditLink": "https://commons.wikimedia.org/wiki/File:Thukpa_(27989841733).jpg",
    "desc1": "La thukpa, soupe de nouilles, et les momos font partie des plats que les voyageurs rencontrent souvent. Les skyu, à base de pâte et de légumes, donnent une autre approche de la cuisine ladakhie. L’orge et la tsampa rappellent les cultures adaptées au milieu ; abricots et produits des vergers sont présents dans plusieurs vallées. Les recettes et les pratiques varient entre familles et communautés.",
    "desc2": "Un thé, un repas préparé dans une maison ou une visite de ferme, lorsqu’ils sont organisés avec les habitants, permettent de comprendre le lien entre cuisine et saisons. Demandez ce qui est cultivé sur place plutôt que de chercher seulement un plat « typique ». La disponibilité de certains ingrédients et le confort des adresses changent selon les secteurs et la période."
  },
  "page_himalaya_ladakh_vie_locale": {
    "title": "Une culture vivante, au-delà des monastères.",
    "image": "/culture-himalaya-ladakh-1200.webp",
    "imageAlt": "Danses masquées au festival de Hemis, au Ladakh.",
    "caption": "Danses masquées au festival de Hemis, au Ladakh.",
    "creditText": "Photo : Sdesh (Sarang Deshpande) · CC BY-SA 4.0 · format WebP",
    "creditLink": "https://commons.wikimedia.org/wiki/File:Reverie_-_Sarang_Deshpande.jpg",
    "desc1": "Les moulins à prières, les stupas et les murs de mani font partie du paysage religieux. Leurs usages s’expliquent avec respect ; on suit les consignes locales plutôt que de les traiter comme des accessoires. Les festivals peuvent inclure danses et cérémonies, mais ils sont d’abord des événements pour les communautés. Les dates se vérifient chaque année.",
    "desc2": "L’agriculture irriguée, l’élevage, le travail de la laine et les échanges entre villages racontent une autre dimension du Ladakh. Une promenade accompagnée dans un village peut permettre de voir l’organisation des champs et de l’eau. Demandez avant toute photographie et choisissez des rencontres consenties. Limiter les déchets et utiliser l’eau avec mesure a ici un effet concret."
  },
  "page_himalaya_ladakh_preparer": {
    "title": "Préparer l’altitude et choisir la saison.",
    "desc1": "L’été, souvent de juin à septembre, est la période la plus simple pour de nombreux circuits, mais la route depuis Manali et chaque secteur suivent leurs propres conditions. Mai et octobre peuvent convenir à certaines découvertes avec davantage de froid et de contraintes. L’hiver nécessite une proposition spécifique : hébergements, routes et activités ne fonctionnent pas comme en été.",
    "desc2": "Un séjour d’environ dix à quatorze jours laisse plus de place à la vallée de Leh et à une sélection d’autres secteurs. À l’arrivée à Leh, prévoyez au moins 48 heures de repos complet avant de partir vers des secteurs plus élevés, conformément à l’avis du tourisme local. Demandez aussi un avis médical individualisé avant un voyage d’altitude. Notre programme tient compte de l’acclimatation, sans promettre qu’elle supprime tous les risques. Autorisations, accès, météo et liaisons sont vérifiés avant confirmation ; des étapes peuvent être adaptées sur place."
  },
  "page_himalaya_ladakh_reperes": {
    "title": "Pour approfondir votre découverte.",
    "desc": "Ces repères s’appuient notamment sur les organismes publics du tourisme et du patrimoine. Les accès, les horaires et les conditions saisonnières sont vérifiés pour votre parcours.",
    "links": [
      {
        "label": "Ladakh : territoire et superficie",
        "url": "https://ladakh.gov.in/public-works-department/"
      },
      {
        "label": "Leh : histoire",
        "url": "https://leh.nic.in/about-district/history/"
      },
      {
        "label": "Tourisme et accès",
        "url": "https://ladakh.gov.in/tourism/"
      },
      {
        "label": "Patrimoine ladakhi",
        "url": "https://heritage.ladakh.gov.in/"
      },
      {
        "label": "Quand partir en Inde ?",
        "url": "/quand-partir-inde"
      },
      {
        "label": "Conseils pratiques pour votre voyage",
        "url": "/conseils-pratiques"
      }
    ]
  },
  "page_himalaya_ladakh_cta": {
    "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
    "title": "Et si nous en parlions ?",
    "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    "buttonText": "Créons votre voyage",
    "buttonLink": "/creer-mon-voyage?envie=Ladakh%20%C2%B7%20Himalaya"
  },
  "page_himalaya_ladakh_why": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title": "Pourquoi voyager ",
    "titleHighlight": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "features": [
      {
        "title": "Experts locaux",
        "desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
        "illustrationClass": "why-illustration-1",
        "icon": "/why-icon-local.svg"
      },
      {
        "title": "Voyages sur mesure",
        "desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
        "illustrationClass": "why-illustration-2",
        "icon": "/why-icon-tailored.svg"
      },
      {
        "title": "Guides privés",
        "desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
        "illustrationClass": "why-illustration-3",
        "icon": "/why-icon-guides.svg"
      },
      {
        "title": "Assistance voyage 24h/24 et 7j/7",
        "desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
        "illustrationClass": "why-illustration-4",
        "icon": "/why-icon-assistance.svg"
      }
    ]
  },
  "page_himalaya_ladakh_theme_hero": {},
  "page_himalaya_ladakh_theme_postage": {},
  "page_himalaya_ladakh_theme_nav": {},
  "page_himalaya_ladakh_theme_region": {},
  "page_himalaya_ladakh_theme_geographie": {},
  "page_himalaya_ladakh_theme_histoire": {},
  "page_himalaya_ladakh_theme_lieux": {},
  "page_himalaya_ladakh_theme_trips_header": {},
  "page_himalaya_ladakh_theme_cards": [],
  "page_himalaya_ladakh_theme_saveurs": {},
  "page_himalaya_ladakh_theme_vie_locale": {},
  "page_himalaya_ladakh_theme_preparer": {},
  "page_himalaya_ladakh_theme_reperes": {},
  "page_himalaya_ladakh_theme_cta": {},
  "page_himalaya_ladakh_theme_why": {},
  "circuit_ladakh_route_hero": {
    "eyebrow": "VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE",
    "title": "Vers le Ladakh, par la route",
    "desc": "Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.",
    "image": "/ladakh-opt-1600.webp",
    "imageAlt": "Vers le Ladakh, par la route"
  },
  "circuit_ladakh_route_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "circuit_ladakh_route_facts": {
    "dureeLabel": "RYTHME",
    "dureeValue": "Un voyage d’altitude",
    "faconLabel": "PARCOURS",
    "faconValue": "Delhi · Amritsar · Manali · Jispa · Leh",
    "equipeLabel": "FORMULE",
    "equipeValue": "Sur mesure · devis personnalisé"
  },
  "circuit_ladakh_route_chapters": {
    "link1": "L’essentiel",
    "link2": "Le parcours détaillé",
    "link3": "Votre confort",
    "link4": "D’autres idées de voyage",
    "link5": "Personnaliser ce voyage"
  },
  "circuit_ladakh_route_highlights": {
    "eyebrow": "LES MOMENTS DU VOYAGE",
    "title": "Ce qui donne son caractère au parcours.",
    "item1Number": "01",
    "item1Text": "Le Temple d’Or à Amritsar",
    "item2Number": "02",
    "item2Text": "Les vallées autour de Manali et Jispa",
    "item3Number": "03",
    "item3Text": "La montée vers Leh, avec des haltes adaptées",
    "items": [
      {
        "number": "01",
        "title": "Le Temple d’Or à Amritsar"
      },
      {
        "number": "02",
        "title": "Les vallées autour de Manali et Jispa"
      },
      {
        "number": "03",
        "title": "La montée vers Leh, avec des haltes adaptées"
      }
    ]
  },
  "circuit_ladakh_route_fil_voyage": {
    "title": "L’esprit du voyage.",
    "route": "Delhi · Amritsar · Manali · Jispa · Leh",
    "desc": "Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment."
  },
  "circuit_ladakh_route_rythme": {
    "eyebrow": "LE RYTHME DE CE PARCOURS",
    "title": "La route et l’altitude",
    "desc1": "La progression en altitude, les pauses et les conditions des cols guident le programme. Des nuits d’acclimatation et une marge pour les accès sont discutées avant validation.",
    "desc2": "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
  },
  "circuit_ladakh_route_reading_advice": {
    "eyebrow": "POUR PRÉPARER CE PARCOURS",
    "desc": "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.",
    "link1Text": "Choisir la saison",
    "link1Url": "/quand-partir-inde",
    "link2Text": "Comprendre l’accompagnement",
    "link2Url": "/voyage-chauffeur",
    "link3Text": "Préparer le départ",
    "link3Url": "/conseils-pratiques"
  },
  "circuit_ladakh_route_programme": {
    "eyebrow": "LES GRANDES ÉTAPES",
    "title": "Un fil conducteur. ",
    "titleEm": "Votre liberté.",
    "desc": "Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.",
    "steps": [
      {
        "num": "01",
        "title": "Delhi & Amritsar",
        "desc": "Découvrir Amritsar et le Temple d’Or, dans le respect des usages du lieu."
      },
      {
        "num": "02",
        "title": "Manali",
        "desc": "Rejoindre la montagne et prévoir une halte avant de poursuivre vers les hautes vallées."
      },
      {
        "num": "03",
        "title": "Jispa",
        "desc": "Faire étape sur la route de Leh. L’ouverture des cols et les conditions météo peuvent modifier le programme."
      },
      {
        "num": "04",
        "title": "Leh",
        "desc": "Accorder du temps au repos et à l’acclimatation avant les visites. Le trajet, les nuits et l’altitude se préparent individuellement."
      }
    ],
    "days": [
      {
        "dayNumber": "01",
        "title": "Delhi & Amritsar",
        "desc": "Découvrir Amritsar et le Temple d’Or, dans le respect des usages du lieu."
      },
      {
        "dayNumber": "02",
        "title": "Manali",
        "desc": "Rejoindre la montagne et prévoir une halte avant de poursuivre vers les hautes vallées."
      },
      {
        "dayNumber": "03",
        "title": "Jispa",
        "desc": "Faire étape sur la route de Leh. L’ouverture des cols et les conditions météo peuvent modifier le programme."
      },
      {
        "dayNumber": "04",
        "title": "Leh",
        "desc": "Accorder du temps au repos et à l’acclimatation avant les visites. Le trajet, les nuits et l’altitude se préparent individuellement."
      }
    ]
  },
  "circuit_ladakh_route_organisation": {
    "title": "Ce que nous choisissons ensemble.",
    "desc1": "Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.",
    "desc2": "Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite."
  },
  "circuit_ladakh_route_logistics": {
    "item1_eyebrow": "HÉBERGEMENTS",
    "item1_title": "Des adresses à votre image.",
    "item1_desc": "Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.",
    "item2_eyebrow": "ACCOMPAGNEMENT",
    "item2_title": "La bonne présence.",
    "item2_desc": "Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.",
    "item3_eyebrow": "BUDGET & PRESTATIONS",
    "item3_title": "Une proposition détaillée.",
    "item3_desc": "Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation."
  },
  "circuit_ladakh_route_faq": {
    "eyebrow": "AVANT DE CHOISIR",
    "title": "Questions pour préparer ce voyage.",
    "bottomLinkText": "Toutes les questions fréquentes →",
    "bottomLinkUrl": "/faq",
    "items": [
      {
        "question": "Peut-on modifier les étapes et la durée ?",
        "answer": "Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours."
      },
      {
        "question": "Comment choisir nos hébergements ?",
        "answer": "Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation."
      },
      {
        "question": "Comment connaître le prix et les prestations ?",
        "answer": "Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément."
      }
    ]
  },
  "circuit_ladakh_route_related_journeys": {
    "eyebrow": "PROLONGER L’INSPIRATION",
    "title": "D’autres itinéraires à découvrir.",
    "allLinkText": "Toute notre collection →",
    "allLinkUrl": "/voyages",
    "journeys": [
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Ladakh, l’essentiel",
        "desc": "Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.",
        "image": "/ladakh-opt-960.webp",
        "link": "/ladakh-essentiel",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Aux sources du Gange",
        "desc": "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
        "image": "/varanasi-opt-960.webp",
        "link": "/sources-gange",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "De palais en villages.",
        "desc": "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
        "image": "/jaipur-opt-960.webp",
        "link": "/rajasthan",
        "linkText": "Découvrir le parcours →"
      }
    ]
  },
  "circuit_ladakh_route_cta": {
    "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
    "title": "Et si nous en parlions ?",
    "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    "buttonText": "Créons votre voyage",
    "buttonLink": "/creer-mon-voyage?envie=Vers%20le%20Ladakh,%20par%20la%20route"
  },
  "circuit_ladakh_route_why_indeora": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title": "Pourquoi voyager ",
    "titleHighlight": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "features": [
      {
        "title": "Experts locaux",
        "desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
        "illustrationClass": "why-illustration-1",
        "icon": "/why-icon-local.svg"
      },
      {
        "title": "Voyages sur mesure",
        "desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
        "illustrationClass": "why-illustration-2",
        "icon": "/why-icon-tailored.svg"
      },
      {
        "title": "Guides privés",
        "desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
        "illustrationClass": "why-illustration-3",
        "icon": "/why-icon-guides.svg"
      },
      {
        "title": "Assistance voyage 24h/24 et 7j/7",
        "desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
        "illustrationClass": "why-illustration-4",
        "icon": "/why-icon-assistance.svg"
      }
    ]
  },
  "circuit_ladakh_route_theme_hero": {},
  "circuit_ladakh_route_theme_postage": {},
  "circuit_ladakh_route_theme_facts": {},
  "circuit_ladakh_route_theme_chapters": {},
  "circuit_ladakh_route_theme_highlights": {},
  "circuit_ladakh_route_theme_fil_voyage": {},
  "circuit_ladakh_route_theme_rythme": {},
  "circuit_ladakh_route_theme_advice": {},
  "circuit_ladakh_route_theme_programme": {},
  "circuit_ladakh_route_theme_organisation": {},
  "circuit_ladakh_route_theme_logistics": {},
  "circuit_ladakh_route_theme_faq": {},
  "circuit_ladakh_route_theme_related_journeys": {},
  "circuit_ladakh_route_theme_cta": {},
  "circuit_ladakh_route_theme_why_indeora": {},
  "circuit_ladakh_essentiel_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "circuit_ladakh_essentiel_facts": {
    "dureeLabel": "RYTHME",
    "dureeValue": "Lentement, en altitude",
    "faconLabel": "PARCOURS",
    "faconValue": "Delhi · Leh · Nubra · Pangong",
    "equipeLabel": "FORMULE",
    "equipeValue": "Sur mesure · devis personnalisé"
  },
  "circuit_ladakh_essentiel_highlights": {
    "eyebrow": "LES MOMENTS DU VOYAGE",
    "title": "Ce qui donne son caractère au parcours.",
    "item1Number": "01",
    "item1Text": "Les monastères autour de Leh",
    "item2Number": "02",
    "item2Text": "Les paysages de la vallée de Nubra",
    "item3Number": "03",
    "item3Text": "Les horizons de Pangong, selon les conditions"
  },
  "circuit_ladakh_essentiel_rythme": {
    "eyebrow": "LE RYTHME DE CE PARCOURS",
    "title": "Le temps de s’acclimater",
    "desc1": "Les premières journées à Leh se préparent avec un rythme adapté. Les excursions vers Nubra et Pangong se choisissent ensuite selon les conditions, les autorisations et vos besoins.",
    "desc2": "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
  },
  "circuit_ladakh_essentiel_reading_advice": {
    "eyebrow": "POUR PRÉPARER CE PARCOURS",
    "desc": "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.",
    "link1Text": "Choisir la saison",
    "link1Url": "/quand-partir-inde",
    "link2Text": "Comprendre l’accompagnement",
    "link2Url": "/voyage-chauffeur",
    "link3Text": "Préparer le départ",
    "link3Url": "/conseils-pratiques"
  },
  "circuit_ladakh_essentiel_theme_programme": {},
  "circuit_ladakh_essentiel_theme_organisation": {},
  "circuit_ladakh_essentiel_organisation": {
    "title": "Ce que nous choisissons ensemble.",
    "desc1": "Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.",
    "desc2": "Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite."
  },
  "circuit_ladakh_essentiel_theme_logistics": {},
  "circuit_ladakh_essentiel_theme_faq": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "48px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%"
    },
    "eyebrow": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.6px",
      "lineHeight": "1.75",
      "margin": "0 0 10px",
      "padding": "0px"
    },
    "title": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "40px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "letterSpacing": "normal",
      "lineHeight": "1.2",
      "margin": "0 0 25px",
      "padding": "0px"
    },
    "item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "18px 0",
      "border": "0px",
      "borderRadius": "0px"
    },
    "question": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "answer": {
      "color": "#424e46",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "18px 0 0",
      "padding": "0px"
    },
    "linkWrap": {
      "backgroundColor": "transparent",
      "margin": "25px 0 0",
      "padding": "0px",
      "textAlign": "left"
    },
    "bottomLink": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "500",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_ladakh_essentiel_theme_related_journeys": {},
  "circuit_ladakh_essentiel_related_journeys": {
    "eyebrow": "PROLONGER L’INSPIRATION",
    "title": "D’autres itinéraires à découvrir.",
    "allLinkText": "Toute notre collection →",
    "allLinkUrl": "/voyages",
    "journeys": [
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Vers le Ladakh, par la route",
        "desc": "Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.",
        "image": "/ladakh-opt-960.webp",
        "link": "/ladakh-route",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Aux sources du Gange",
        "desc": "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
        "image": "/varanasi-opt-960.webp",
        "link": "/sources-gange",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "De palais en villages.",
        "desc": "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
        "image": "/jaipur-opt-960.webp",
        "link": "/rajasthan",
        "linkText": "Découvrir le parcours →"
      }
    ]
  },
  "circuit_ladakh_essentiel_cta": {
    "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
    "title": "Et si nous en parlions ?",
    "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    "buttonText": "Créons votre voyage",
    "buttonLink": "/creer-mon-voyage?envie=Le%20Rajasthan,%20%C3%A0%20hauteur%20de%20village"
  },
  "circuit_ladakh_essentiel_theme_cta": {},
  "circuit_ladakh_essentiel_theme_why_indeora": {},
  "circuit_gange_bengale_hero": {
    "eyebrow": "VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE",
    "title": "Du Gange au Bengale",
    "subtitle": "Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.",
    "desc": "Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.",
    "image": "/varanasi-opt-1600.webp"
  },
  "circuit_gange_bengale_theme_hero": {
    "section": {
      "backgroundColor": "",
      "margin": "-102px 0 0 0",
      "padding": "0px",
      "border": "",
      "borderRadius": "",
      "width": "100%",
      "height": "620px"
    },
    "image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover",
      "objectPosition": "center",
      "margin": "0px",
      "padding": "0px",
      "borderRadius": ""
    },
    "breadcrumbs": {
      "color": "#f5f0e5",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "width": "",
      "maxWidth": "900px"
    },
    "eyebrow": {
      "color": "#ead2a3",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.8px",
      "lineHeight": "1.6",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "title": {
      "color": "#fff8e9",
      "backgroundColor": "",
      "fontSize": "68px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-1px",
      "lineHeight": "1.12",
      "margin": "0 0 24px",
      "padding": "0px"
    },
    "desc": {
      "color": "#f4f1e9",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_gange_spiritualite_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Destinations",
    "breadcrumbText": "Vallée du Gange & Bengale",
    "image": "/varanasi-opt-1600.webp",
    "imageAlt": "Suivre le courant. Écouter une ville.",
    "eyebrow": "DESTINATION · Rishikesh · Varanasi · Bengale",
    "title": "Suivre le courant.\nÉcouter une ville.",
    "desc": "Le Gange traverse des paysages et des traditions vivantes. Nous proposons de les découvrir sans transformer les lieux de pratique en spectacles."
  },
  "page_gange_spiritualite_theme_hero": {
    "section": {
      "backgroundColor": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "100%",
      "height": "710px"
    },
    "image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover",
      "objectPosition": "center",
      "margin": "",
      "padding": "",
      "borderRadius": ""
    },
    "breadcrumbs": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "content": {
      "backgroundColor": "",
      "margin": "",
      "padding": "",
      "width": "",
      "maxWidth": ""
    },
    "eyebrow": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "textTransform": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "title": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "textTransform": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "desc": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "textTransform": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    }
  },
  "page_gange_spiritualite_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_gange_spiritualite_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "page_gange_spiritualite_nav": [
    {
      "label": "La région",
      "url": "#comprendre"
    },
    {
      "label": "Géographie",
      "url": "#geographie"
    },
    {
      "label": "Histoire",
      "url": "#histoire"
    },
    {
      "label": "Lieux à visiter",
      "url": "#lieux"
    },
    {
      "label": "Saveurs",
      "url": "#saveurs"
    },
    {
      "label": "Vie locale",
      "url": "#vie-locale"
    },
    {
      "label": "Préparer le voyage",
      "url": "#preparer"
    },
    {
      "label": "Idées de voyage",
      "url": "#idees-voyage"
    }
  ],
  "page_gange_spiritualite_theme_nav": {
    "nav": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "16px 7%",
      "border": "1px solid #ddd8ce",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "4px 28px"
    },
    "link": {
      "color": "#393e3a",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.5",
      "margin": "0px",
      "padding": "10px 0"
    }
  },
  "page_gange_spiritualite_region": {
    "title": "Le Gange, un fleuve et plusieurs mondes.",
    "image": "/rishikesh-source-opt-1200.webp",
    "imageAlt": "Le yoga au bord du Gange, à Rishikesh.",
    "caption": "Le yoga au bord du Gange, à Rishikesh.",
    "desc1": "Le Gange relie montagnes, plaines agricoles et grandes villes. Pour de nombreux hindous, il est aussi une présence sacrée, associée aux pèlerinages et aux rites. Mais sa vallée ne se réduit pas à la spiritualité : elle raconte les échanges commerciaux, les arts, la cuisine, l’agriculture et la vie de millions de personnes.",
    "desc2": "Nos deux idées de voyage proposent des regards différents. Rishikesh et Haridwar permettent d’approcher les premières grandes villes du fleuve au pied de l’Himalaya. Varanasi offre une immersion dans une cité religieuse et artisanale ; Patna et Kolkata prolongent la découverte vers l’est. On peut apprécier ce voyage sans pratique religieuse, avec curiosité et respect pour les usages des lieux."
  },
  "page_gange_spiritualite_theme_region": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": "none"
    },
    "image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_gange_spiritualite_geographie": {
    "title": "D’où vient le Gange et où va-t-il ?",
    "image": "",
    "imageAlt": "",
    "caption": "",
    "creditText": "",
    "creditLink": "",
    "desc1": "La Bhagirathi prend naissance dans le secteur du glacier de Gangotri. À Devprayag, elle rejoint l’Alaknanda : le fleuve porte alors le nom de Ganga. Son cours est généralement donné à environ 2 525 km jusqu’au golfe du Bengale. Ses nombreux affluents et les différentes branches du delta composent un système beaucoup plus vaste que le seul parcours touristique.",
    "desc2": "Il traverse notamment l’Uttarakhand, l’Uttar Pradesh, le Bihar et le Bengale occidental, avec une portion qui borde le Jharkhand. Ce n’est donc pas un État unique, et lui attribuer une superficie d’État n’aurait pas de sens. Rishikesh et Haridwar sont en Uttarakhand ; Varanasi en Uttar Pradesh ; Patna au Bihar ; Kolkata au Bengale occidental.",
    "desc3": "Kolkata se trouve sur le Hooghly, une branche du système du Gange. Plus à l’est, le cours principal poursuit son chemin vers le Bangladesh, où il est appelé Padma. Entre Rishikesh et Kolkata, les distances sont considérables. Train, avion et route peuvent se combiner : « suivre le Gange » ne signifie pas naviguer sans interruption de ville en ville."
  },
  "page_gange_spiritualite_theme_geographie": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": "none"
    },
    "image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc3": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_gange_spiritualite_histoire": {
    "title": "Une histoire de savoirs, de villes et de croyances.",
    "image": "/varanasi-opt-1600.webp",
    "imageAlt": "Les ghats de Varanasi, entre histoire et vie quotidienne.",
    "caption": "Les ghats de Varanasi, entre histoire et vie quotidienne.",
    "creditText": "",
    "creditLink": "",
    "desc1": "Les plaines du Gange ont favorisé agriculture, échanges et développement de grands centres politiques. Le Magadha, dans l’actuel Bihar et les régions voisines, occupe une place importante dans l’histoire des royaumes et empires anciens. Pataliputra, dont Patna est l’héritière, a notamment été une capitale des Maurya puis des Gupta.",
    "desc2": "Varanasi, également appelée Bénarès ou Kashi, est une ancienne cité de pèlerinage liée à Shiva et un centre de savoirs et d’arts. À proximité, Sarnath est associé au premier enseignement du Bouddha après son éveil. Ces traditions coexistent avec des histoires musulmanes, sikhes et d’autres communautés : les rives du fleuve sont culturellement diverses.",
    "desc3": "À l’époque coloniale, Calcutta devient un centre politique et commercial majeur, puis un foyer de vie intellectuelle et artistique bengalie. Son patrimoine porte à la fois cette période et les transformations de l’Inde moderne. Comprendre le voyage demande de passer des monuments aux habitants : musiciens, tisserands, étudiants, commerçants et artistes continuent d’écrire l’histoire des villes."
  },
  "page_gange_spiritualite_theme_histoire": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": "none"
    },
    "image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc3": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_gange_spiritualite_lieux": {
    "title": "Les étapes et ce qu’elles permettent de découvrir.",
    "image": "/destination-kolkata-1200.webp",
    "imageAlt": "Kolkata : découvrir une autre histoire du Bengale.",
    "caption": "Kolkata : découvrir une autre histoire du Bengale.",
    "city1_title": "Rishikesh : yoga, rives et pied de l’Himalaya.",
    "city1_desc": "Ashrams, promenades et cérémonies du soir côtoient une ville animée. Une séance de yoga avec un enseignant choisi peut convenir aux débutants, sans transformer quelques heures de découverte en retraite. Le site lié au séjour des Beatles raconte une autre période de son histoire. Les activités sur le fleuve dépendent de la saison et des opérateurs autorisés.",
    "city2_title": "Haridwar : une ville de pèlerinage à comprendre.",
    "city2_desc": "Les ghats, notamment Har Ki Pauri, accueillent bains rituels et cérémonies. La visite gagne à être accompagnée pour comprendre les gestes et savoir où se placer. Marchés, offrandes et petites échoppes complètent la découverte. Les grandes fêtes peuvent attirer beaucoup de monde : dates, circulation et confort sont à anticiper plutôt qu’à découvrir le jour de l’arrivée.",
    "city3_title": "Varanasi : marcher, observer et écouter.",
    "city3_desc": "Les ghats se découvrent à pied et, lorsque les conditions le permettent, en bateau au début du jour. Les ruelles, le temple Kashi Vishwanath selon ses conditions d’accès et les marchés donnent plusieurs lectures de la cité. L’aarti du soir est un rite religieux très fréquenté. Il est préférable d’alterner cette intensité avec des moments calmes, un atelier ou une rencontre musicale.",
    "city4_title": "Sarnath : une autre relation au silence.",
    "city4_desc": "À quelques kilomètres de Varanasi, Sarnath présente vestiges, stupas et lieux de pratique bouddhique. Le musée archéologique, lorsqu’il est ouvert, donne des repères sur les sculptures et les périodes. Une visite explique le contexte du premier enseignement du Bouddha et l’évolution du site. Sarnath complète Varanasi ; ce n’est pas un simple arrêt photographique.",
    "city5_title": "Patna, Nalanda et le Bihar : retrouver les centres de savoir.",
    "city5_desc": "Patna permet d’approcher l’histoire de Pataliputra, ses musées et le patrimoine sikh de Takht Sri Patna Sahib. Nalanda et Rajgir peuvent constituer des excursions ou des étapes complémentaires, avec des temps de route à prévoir. Bodhgaya se situe aussi au Bihar, mais n’est pas sur le Gange : son intérêt bouddhique justifie un détour spécifique, pas une confusion géographique.",
    "city6_title": "Kolkata : architecture, littérature et ateliers.",
    "city6_desc": "Le Victoria Memorial, les quartiers anciens, le marché aux fleurs et les rues autour de College Street offrent des regards différents sur la ville. À Kumartuli, les ateliers de statues se visitent avec tact et en respectant le travail en cours. Durga Puja peut transformer la ville en période de fête ; les dates et les conditions d’un séjour se préparent longtemps à l’avance.",
    "city7_title": "Le Bengale au-delà de Kolkata.",
    "city7_desc": "Chandannagar permet de découvrir un héritage français sur le Hooghly ; Serampore conserve d’autres traces européennes. Les Sundarbans proposent un milieu de mangrove et une approche naturaliste distincte, avec une organisation dédiée et sans promesse d’observer un tigre. Ces extensions ne se ressemblent pas : l’histoire des villes, les villages et la nature demandent des choix et du temps.",
    "city8_title": "",
    "city8_desc": ""
  },
  "page_gange_spiritualite_theme_lieux": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": "none"
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo": {
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": "none"
    },
    "image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "article": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "24px 0",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%"
    },
    "articleTitle": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.2px",
      "lineHeight": "1.35",
      "margin": "0 0 14px",
      "padding": "0px"
    },
    "articleDesc": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_gange_spiritualite_trips_header": {
    "eyebrow": "POUR IMAGINER VOTRE PARCOURS",
    "title": "Deux idées de voyage dans cette région."
  },
  "page_gange_spiritualite_theme_trips_header": {
    "section": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "48px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "0px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0 0 30px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "eyebrow": {
      "color": "#a8762e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2.5px",
      "lineHeight": "1.6",
      "margin": "0 0 25px",
      "padding": "0px"
    },
    "title": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "43px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.16",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_gange_spiritualite_cards": [
    {
      "link": "/sources-gange",
      "image": "/varanasi-opt-960.webp",
      "alt": "Aux sources du Gange",
      "eyebrow": "Culture & spiritualité",
      "title": "Aux sources du Gange",
      "desc": "Rishikesh, Haridwar et Varanasi.",
      "linkText": "Découvrir ce voyage"
    },
    {
      "link": "/gange-bengale",
      "image": "/varanasi-opt-960.webp",
      "alt": "Du Gange au Bengale",
      "eyebrow": "Voyage culturel",
      "title": "Du Gange au Bengale",
      "desc": "Varanasi, Patna et Kolkata.",
      "linkText": "Découvrir ce voyage"
    }
  ],
  "page_gange_spiritualite_theme_cards": [
    {
      "card": {
        "backgroundColor": "transparent",
        "margin": "0px",
        "padding": "0px",
        "border": "0px",
        "borderRadius": "0px",
        "width": "100%"
      },
      "image": {
        "width": "100%",
        "height": "auto",
        "objectFit": "cover",
        "objectPosition": "center",
        "borderRadius": "0px",
        "margin": "0px",
        "padding": "0px"
      },
      "content": {
        "backgroundColor": "transparent",
        "margin": "0px",
        "padding": "20px 0",
        "width": "100%"
      },
      "eyebrow": {
        "color": "#a8762e",
        "backgroundColor": "",
        "fontSize": "11px",
        "fontWeight": "400",
        "fontFamily": "",
        "textAlign": "left",
        "textTransform": "uppercase",
        "letterSpacing": "2px",
        "lineHeight": "1.6",
        "margin": "0 0 10px",
        "padding": "0px"
      },
      "title": {
        "color": "#123f35",
        "backgroundColor": "",
        "fontSize": "24px",
        "fontWeight": "400",
        "fontFamily": "",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.25",
        "margin": "0 0 10px",
        "padding": "0px"
      },
      "desc": {
        "color": "#424a46",
        "backgroundColor": "",
        "fontSize": "15px",
        "fontWeight": "400",
        "fontFamily": "",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.6",
        "margin": "0 0 16px",
        "padding": "0px"
      },
      "link": {
        "color": "#a8762e",
        "backgroundColor": "",
        "fontSize": "13px",
        "fontWeight": "500",
        "fontFamily": "",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "normal",
        "margin": "0px",
        "padding": "0px"
      }
    },
    {
      "card": {
        "backgroundColor": "transparent",
        "margin": "0px",
        "padding": "0px",
        "border": "0px",
        "borderRadius": "0px",
        "width": "100%"
      },
      "image": {
        "width": "100%",
        "height": "auto",
        "objectFit": "cover",
        "objectPosition": "center",
        "borderRadius": "0px",
        "margin": "0px",
        "padding": "0px"
      },
      "content": {
        "backgroundColor": "transparent",
        "margin": "0px",
        "padding": "20px 0",
        "width": "100%"
      },
      "eyebrow": {
        "color": "#a8762e",
        "backgroundColor": "",
        "fontSize": "11px",
        "fontWeight": "400",
        "fontFamily": "",
        "textAlign": "left",
        "textTransform": "uppercase",
        "letterSpacing": "2px",
        "lineHeight": "1.6",
        "margin": "0 0 10px",
        "padding": "0px"
      },
      "title": {
        "color": "#123f35",
        "backgroundColor": "",
        "fontSize": "24px",
        "fontWeight": "400",
        "fontFamily": "",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.25",
        "margin": "0 0 10px",
        "padding": "0px"
      },
      "desc": {
        "color": "#424a46",
        "backgroundColor": "",
        "fontSize": "15px",
        "fontWeight": "400",
        "fontFamily": "",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.6",
        "margin": "0 0 16px",
        "padding": "0px"
      },
      "link": {
        "color": "#a8762e",
        "backgroundColor": "",
        "fontSize": "13px",
        "fontWeight": "500",
        "fontFamily": "",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "normal",
        "margin": "0px",
        "padding": "0px"
      }
    }
  ],
  "page_gange_spiritualite_saveurs": {
    "title": "Des goûts qui changent avec le fleuve.",
    "image": "/meal-gange-spiritualite-1200.webp",
    "imageAlt": "Khasta kachori et aloo sabzi, une spécialité végétarienne de l’Uttar Pradesh.",
    "caption": "Khasta kachori et aloo sabzi, une spécialité végétarienne de l’Uttar Pradesh.",
    "creditText": "Photo : Shobhit Dwivedi · CC BY-SA 4.0 · format WebP",
    "creditLink": "https://commons.wikimedia.org/wiki/File:Aloo_ki_sabji_with_Kachori.JPG",
    "desc1": "À Rishikesh et dans les secteurs de pèlerinage, la cuisine végétarienne tient une place importante : thalis, lentilles, pains et petites préparations sucrées donnent des premiers repères. À Varanasi, les kachoris, le sabzi, les douceurs et certaines préparations saisonnières racontent une culture culinaire urbaine. Un parcours de dégustation choisi avec soin est plus utile qu’une succession d’échoppes.",
    "desc2": "Au Bihar, le litti chokha associe boules de pâte farcies et légumes préparés. Au Bengale, poissons, riz, moutarde et douceurs offrent d’autres saveurs ; le mishti doi et les pâtisseries au lait sont des découvertes possibles. Les tables végétariennes restent accessibles. Nous tenons compte des allergies et sélectionnons des lieux adaptés : l’envie de goûter n’impose ni piment fort ni alimentation inhabituelle à chaque repas."
  },
  "page_gange_spiritualite_theme_saveurs": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "creditLink": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "5px 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_gange_spiritualite_vie_locale": {
    "title": "Approcher les rites et la vie des quartiers.",
    "image1": "/culture-gange-spiritualite-1200.webp",
    "image1Alt": "Un artisan de Kumartuli prépare les statues de Durga à Kolkata.",
    "caption1": "Un artisan de Kumartuli prépare les statues de Durga à Kolkata.",
    "creditText1": "Photo : Mike Prince · CC BY 2.0 · format WebP",
    "creditLink1": "https://commons.wikimedia.org/wiki/File:Durga_Idols_at_Kumartuli_(16372138401).jpg",
    "image2": "",
    "image2Alt": "",
    "caption2": "",
    "desc1": "Varanasi est connue pour ses soieries et ses traditions musicales. Une visite d’atelier aide à comprendre les techniques, les temps de fabrication et les conditions du travail. À Kolkata, littérature, cafés, ateliers et quartiers commerçants permettent de voir une ville actuelle autant qu’un patrimoine colonial. Les rencontres sont choisies en fonction de vos intérêts et de l’accord de ceux qui accueillent.",
    "desc2": "Sur les ghats, certains gestes relèvent de la prière, d’autres du deuil ou de la vie quotidienne. Les crémations ne sont pas un spectacle ; ne photographiez pas les personnes endeuillées ni les rites funéraires. Demandez l’autorisation pour les portraits et suivez les règles des temples. Notre rôle est de donner des clés de compréhension sans vous imposer une croyance ou mettre en scène l’intimité des habitants."
  },
  "page_gange_spiritualite_theme_vie_locale": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo1": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "image1": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption1": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "photo2": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "image2": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption2": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_gange_spiritualite_preparer": {
    "title": "Composer un voyage cohérent.",
    "desc1": "Octobre à mars est souvent adapté aux villes des plaines, tandis que Rishikesh demande aussi de tenir compte des conditions de l’Uttarakhand. Les mois d’été peuvent être très chauds ; la mousson change le niveau du fleuve et les possibilités de navigation. Brouillard hivernal, grands rassemblements et fêtes peuvent modifier déplacements et visites. Chaque étape a ses contraintes propres.",
    "desc2": "Une semaine à une dizaine de jours peut se concentrer sur Rishikesh, Haridwar et Varanasi, selon les liaisons. Pour aller jusqu’à Patna et Kolkata, une durée plus généreuse permet de garder des journées de découverte. Le programme « Aux sources du Gange » est une introduction aux villes du haut cours : il ne comprend pas automatiquement le glacier de Gaumukh. Une vraie approche des sources en montagne demande une proposition distincte."
  },
  "page_gange_spiritualite_theme_preparer": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_gange_spiritualite_reperes": {
    "title": "Pour approfondir votre découverte.",
    "desc": "Ces repères s’appuient notamment sur les organismes publics du tourisme et du patrimoine. Les accès, les horaires et les conditions saisonnières sont vérifiés pour votre parcours.",
    "links": [
      {
        "label": "Le cours du Gange",
        "url": "https://nmcg.nic.in/courseofganga.aspx",
        "external": true
      },
      {
        "label": "Rishikesh",
        "url": "https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh",
        "external": true
      },
      {
        "label": "Varanasi",
        "url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi",
        "external": true
      },
      {
        "label": "Kolkata",
        "url": "https://www.incredibleindia.gov.in/en/west-bengal/kolkata",
        "external": true
      },
      {
        "label": "Quand partir en Inde ?",
        "url": "/quand-partir-inde",
        "external": false
      },
      {
        "label": "Conseils pratiques pour votre voyage",
        "url": "/conseils-pratiques",
        "external": false
      }
    ]
  },
  "page_gange_spiritualite_theme_reperes": {
    "section": {
      "backgroundColor": "#f5f6f3",
      "margin": "0px",
      "padding": "30px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "28px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "nav": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "gap": "8px 20px"
    },
    "link": {
      "color": "#4d5754",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "10px 0"
    }
  },
  "page_gange_spiritualite_cta": {
    "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
    "title": "Et si nous en parlions ?",
    "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    "buttonText": "Créons votre voyage",
    "buttonLink": "/creer-mon-voyage?envie=Rishikesh%20%C2%B7%20Varanasi%20%C2%B7%20Bengale"
  },
  "page_gange_spiritualite_theme_cta": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "70px 7% 80px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "0px"
    },
    "eyebrow": {
      "color": "#a8762e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "center",
      "textTransform": "uppercase",
      "letterSpacing": "2.5px",
      "lineHeight": "1.6",
      "margin": "0 0 25px",
      "padding": "0px"
    },
    "title": {
      "color": "#193e35",
      "backgroundColor": "",
      "fontSize": "48px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "center",
      "textTransform": "none",
      "letterSpacing": "-0.5px",
      "lineHeight": "1.2",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "center",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.75",
      "margin": "18px 0 25px",
      "padding": "0px"
    },
    "button": {
      "color": "#193e35",
      "backgroundColor": "#c5a059",
      "fontSize": "13px",
      "fontWeight": "500",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "center",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "14px 28px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "auto",
      "height": "auto"
    }
  },
  "page_gange_spiritualite_why": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title_start": "Pourquoi voyager ",
    "title_em": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "box1_title": "Experts locaux",
    "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
    "box2_title": "Voyages sur mesure",
    "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
    "box3_title": "Guides privés",
    "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
    "box4_title": "Assistance voyage 24h/24 et 7j/7",
    "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
  },
  "page_gange_spiritualite_theme_why": {
    "section": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "48px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "0px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0 0 30px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "eyebrow": {
      "color": "#a8762e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2.5px",
      "lineHeight": "1.6",
      "margin": "0 0 25px",
      "padding": "0px"
    },
    "title": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "43px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.16",
      "margin": "0px",
      "padding": "0px"
    },
    "titleEm": {
      "color": "#123f35",
      "fontStyle": "italic",
      "fontWeight": "400"
    },
    "link": {
      "color": "#99533f",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "1.8px",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0 0 8px"
    },
    "grid": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "gap": "22px"
    },
    "article": {
      "backgroundColor": "#303637",
      "margin": "0px",
      "padding": "28px 24px 32px",
      "border": "1px solid #4a5051",
      "borderRadius": "16px"
    },
    "illustration": {
      "width": "80px",
      "height": "74px",
      "margin": "0 auto 16px",
      "padding": "0px",
      "borderRadius": "0px"
    },
    "boxTitle": {
      "color": "#ffffff",
      "backgroundColor": "",
      "fontSize": "22px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "center",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.3",
      "margin": "0 0 12px",
      "padding": "0px"
    },
    "boxDesc": {
      "color": "#e2ded6",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "center",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.75",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_sources_gange_hero": {
    "eyebrow": "VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE",
    "title": "Aux sources du Gange",
    "desc": "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
    "subtitle": "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
    "image": "/varanasi-opt-1600.webp"
  },
  "circuit_sources_gange_theme_hero": {
    "section": {
      "backgroundColor": "",
      "margin": "-102px 0 0 0",
      "padding": "0px",
      "border": "",
      "borderRadius": "",
      "width": "100%",
      "height": "620px"
    },
    "image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover",
      "objectPosition": "center",
      "margin": "0px",
      "padding": "0px"
    },
    "breadcrumbs": {
      "color": "#f5f0e5",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "width": "",
      "maxWidth": "900px"
    },
    "eyebrow": {
      "color": "#ead2a3",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.8px",
      "lineHeight": "1.6",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "title": {
      "color": "#fff8e9",
      "backgroundColor": "",
      "fontSize": "68px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-1px",
      "lineHeight": "1.12",
      "margin": "0 0 24px",
      "padding": "0px"
    },
    "desc": {
      "color": "#f4f1e9",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_sources_gange_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "circuit_sources_gange_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "circuit_sources_gange_facts": {
    "label1": "RYTHME",
    "value1": "Culture & spiritualité",
    "label2": "PARCOURS",
    "value2": "Delhi · Rishikesh · Haridwar · Varanasi",
    "label3": "FORMULE",
    "value3": "Sur mesure · devis personnalisé"
  },
  "circuit_sources_gange_theme_facts": {
    "section": {
      "backgroundColor": "##303637",
      "margin": "0px",
      "padding": "24px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "gap": "30px",
      "width": "100%"
    },
    "item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "textAlign": "left"
    },
    "label": {
      "color": "#e8c28a",
      "fontSize": "9px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "1.4px",
      "lineHeight": "1.6",
      "textTransform": "uppercase",
      "margin": "0 0 4px"
    },
    "value": {
      "color": "#fff8e9",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.4",
      "margin": "0px"
    },
    "icon": {
      "color": "#e8c28a",
      "width": "20px",
      "height": "20px"
    }
  },
  "circuit_sources_gange_chapters": {
    "link1": "L’essentiel",
    "link2": "Le parcours détaillé",
    "link3": "Votre confort",
    "link4": "D’autres idées de voyage",
    "link5": "Personnaliser ce voyage"
  },
  "circuit_sources_gange_theme_chapters": {
    "nav": {},
    "link": {},
    "ctaLink": {}
  },
  "circuit_sources_gange_highlights": {
    "eyebrow": "LES MOMENTS DU VOYAGE",
    "title": "Ce qui donne son caractère au parcours.",
    "item1Number": "01",
    "item1Text": "Les rives du Gange à Rishikesh",
    "item2Number": "02",
    "item2Text": "Les traditions vivantes de Haridwar",
    "item3Number": "03",
    "item3Text": "Les ghats et les ruelles de Varanasi",
    "items": [
      {
        "num": "01",
        "title": "Les rives du Gange à Rishikesh",
        "desc": ""
      },
      {
        "num": "02",
        "title": "Les traditions vivantes de Haridwar",
        "desc": ""
      },
      {
        "num": "03",
        "title": "Les traditions vivantes de Haridwar",
        "desc": ""
      }
    ]
  },
  "circuit_sources_gange_theme_highlights": {
    "section": {},
    "leftCol": {},
    "eyebrow": {},
    "title": {},
    "list": {},
    "item": {},
    "itemNumber": {},
    "itemTitle": {}
  },
  "circuit_sources_gange_fil_voyage": {
    "title": "L’esprit du voyage.",
    "desc1": "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.",
    "desc2": "Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues.",
    "route": "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.",
    "desc": "Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues."
  },
  "circuit_sources_gange_theme_fil_voyage": {
    "section": {},
    "title": {},
    "contentCol": {},
    "route": {},
    "desc": {}
  },
  "circuit_sources_gange_rythme": {
    "eyebrow": "LE RYTHME DE CE PARCOURS",
    "title": "Les villes sacrées au rythme du fleuve",
    "desc1": "Les temps de découverte sont adaptés aux usages des lieux de culte. Les cérémonies se vivent avec respect ; leur déroulement dépend de la vie locale.",
    "desc2": "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
  },
  "circuit_sources_gange_theme_rythme": {
    "section": {},
    "leftCol": {},
    "eyebrow": {},
    "title": {},
    "contentCol": {},
    "desc1": {},
    "desc2": {}
  },
  "circuit_sources_gange_reading_advice": {
    "eyebrow": "POUR PRÉPARER CE PARCOURS",
    "desc": "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.",
    "link1Text": "Choisir la saison",
    "link1Url": "/quand-partir-inde",
    "link2Text": "Comprendre l’accompagnement",
    "link2Url": "/voyage-chauffeur",
    "link3Text": "Préparer le départ",
    "link3Url": "/conseils-pratiques"
  },
  "circuit_sources_gange_theme_advice": {
    "section": {},
    "eyebrow": {},
    "desc": {},
    "nav": {},
    "link": {}
  },
  "circuit_sources_gange_programme": {
    "eyebrow": "LES GRANDES ÉTAPES",
    "title": "Un fil conducteur. ",
    "titleEm": "Votre liberté.",
    "desc": "Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.",
    "ctaText": "",
    "ctaLink": "",
    "days": [
      {
        "dayNumber": "01",
        "title": "Delhi",
        "desc": "Une arrivée accompagnée et une première découverte de la capitale.",
        "night": ""
      },
      {
        "dayNumber": "02",
        "title": "Rishikesh",
        "desc": "Promenades sur les rives du Gange, temps libre et rencontres autour des traditions du yoga.",
        "night": ""
      },
      {
        "dayNumber": "03",
        "title": "Haridwar",
        "desc": "Observer les rituels publics avec un accompagnateur et respecter les espaces réservés aux pratiquants.",
        "night": ""
      },
      {
        "dayNumber": "04",
        "title": "Varanasi",
        "desc": "Découvrir la ville au lever du jour, ses ruelles et ses ghats. Les déplacements entre régions sont choisis avec vous.",
        "night": ""
      }
    ],
    "steps": [
      {
        "num": "01",
        "title": "Delhi",
        "desc": "Une arrivée accompagnée et une première découverte de la capitale."
      },
      {
        "num": "02",
        "title": "Rishikesh",
        "desc": "Promenades sur les rives du Gange, temps libre et rencontres autour des traditions du yoga."
      },
      {
        "num": "03",
        "title": "Haridwar",
        "desc": "Observer les rituels publics avec un accompagnateur et respecter les espaces réservés aux pratiquants."
      },
      {
        "num": "04",
        "title": "Varanasi",
        "desc": "Découvrir la ville au lever du jour, ses ruelles et ses ghats. Les déplacements entre régions sont choisis avec vous."
      }
    ]
  },
  "circuit_sources_gange_theme_programme": {
    "section": {},
    "leftCol": {},
    "eyebrow": {},
    "title": {},
    "cta": {},
    "nav": {},
    "navItem": {},
    "navItemNumber": {},
    "rightCol": {},
    "dayItem": {},
    "daySummary": {},
    "dayNumber": {},
    "dayTitle": {},
    "dayToggle": {},
    "dayDesc": {},
    "dayNight": {}
  },
  "circuit_sources_gange_organisation": {
    "title": "Ce que nous choisissons ensemble.",
    "desc1": "Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.",
    "desc2": "Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite."
  },
  "circuit_sources_gange_theme_organisation": {
    "section": {},
    "title": {},
    "contentCol": {},
    "desc1": {},
    "desc2": {}
  },
  "circuit_sources_gange_logistics": {
    "block1_eyebrow": "HÉBERGEMENTS",
    "block1_title": "Des adresses à votre image.",
    "block1_desc": "Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.",
    "block2_eyebrow": "ACCOMPAGNEMENT",
    "block2_title": "La bonne présence.",
    "block2_desc": "Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.",
    "block3_eyebrow": "BUDGET & PRESTATIONS",
    "block3_title": "Une proposition détaillée.",
    "block3_desc": "Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation."
  },
  "circuit_sources_gange_theme_logistics": {
    "section": {},
    "card": {},
    "eyebrow": {},
    "title": {},
    "desc": {}
  },
  "circuit_sources_gange_faq": {
    "eyebrow": "AVANT DE CHOISIR",
    "title": "Questions pour préparer ce voyage.",
    "bottomLinkText": "Toutes les questions fréquentes →",
    "bottomLinkUrl": "/faq",
    "items": [
      {
        "question": "Peut-on modifier les étapes et la durée ?",
        "answer": "Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours.",
        "q": "Peut-on modifier les étapes et la durée ?",
        "a": "Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours."
      },
      {
        "question": "Comment choisir nos hébergements ?",
        "answer": "Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation.",
        "q": "Comment choisir nos hébergements ?",
        "a": "Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation."
      },
      {
        "question": "Comment connaître le prix et les prestations ?",
        "answer": "Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément.",
        "q": "Comment connaître le prix et les prestations ?",
        "a": "Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément."
      }
    ]
  },
  "circuit_sources_gange_theme_faq": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "48px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%"
    },
    "eyebrow": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.6px",
      "lineHeight": "1.75",
      "margin": "0 0 10px",
      "padding": "0px"
    },
    "title": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "40px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "letterSpacing": "normal",
      "lineHeight": "1.2",
      "margin": "0 0 25px",
      "padding": "0px"
    },
    "item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "18px 0",
      "border": "",
      "borderRadius": "0px"
    },
    "question": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "answer": {
      "color": "#424e46",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "18px 0 0",
      "padding": "0px"
    },
    "linkWrap": {
      "backgroundColor": "transparent",
      "margin": "25px 0 0",
      "padding": "0px",
      "textAlign": "left"
    },
    "bottomLink": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "500",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_sources_gange_related_journeys": {
    "eyebrow": "PROLONGER L’INSPIRATION",
    "title": "D’autres itinéraires à découvrir.",
    "allLinkText": "Toute notre collection →",
    "allLinkUrl": "/voyages",
    "linkText": "Toute notre collection →",
    "linkUrl": "/voyages",
    "journeys": [
      {
        "image": "/ladakh-opt-960.webp",
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Vers le Ladakh, par la route",
        "desc": "Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.",
        "linkText": "Découvrir le parcours →",
        "link": "/ladakh-route",
        "linkUrl": "/ladakh-route"
      },
      {
        "image": "/ladakh-opt-960.webp",
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Ladakh, l’essentiel",
        "desc": "Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.",
        "linkText": "Découvrir le parcours →",
        "link": "/ladakh-essentiel",
        "linkUrl": "/ladakh-essentiel"
      },
      {
        "image": "/jaipur-opt-960.webp",
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "De palais en villages.",
        "desc": "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
        "linkText": "Découvrir le parcours →",
        "link": "/rajasthan",
        "linkUrl": "/rajasthan"
      }
    ],
    "items": [
      {
        "image": "/ladakh-opt-960.webp",
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Vers le Ladakh, par la route",
        "desc": "Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.",
        "linkText": "Découvrir le parcours →",
        "link": "/ladakh-route",
        "linkUrl": "/ladakh-route"
      },
      {
        "image": "/ladakh-opt-960.webp",
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Ladakh, l’essentiel",
        "desc": "Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.",
        "linkText": "Découvrir le parcours →",
        "link": "/ladakh-essentiel",
        "linkUrl": "/ladakh-essentiel"
      },
      {
        "image": "/jaipur-opt-960.webp",
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "De palais en villages.",
        "desc": "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
        "linkText": "Découvrir le parcours →",
        "link": "/rajasthan",
        "linkUrl": "/rajasthan"
      }
    ]
  },
  "circuit_sources_gange_theme_related_journeys": {
    "section": {},
    "heading": {},
    "headerEyebrow": {},
    "headerTitle": {},
    "headerLink": {},
    "grid": {},
    "card": {},
    "image": {},
    "cardContent": {},
    "cardEyebrow": {},
    "cardTitle": {},
    "cardDesc": {},
    "cardLink": {}
  },
  "circuit_sources_gange_cta": {
    "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
    "title": "Et si nous en parlions ?",
    "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    "buttonText": "Créons votre voyage",
    "buttonLink": "/creer-mon-voyage?envie=Aux%20sources%20du%20Gange"
  },
  "circuit_sources_gange_theme_cta": {
    "section": {},
    "eyebrow": {},
    "title": {},
    "desc": {},
    "button": {}
  },
  "circuit_sources_gange_why_indeora": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title": "Pourquoi voyager ",
    "titleHighlight": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "features": [
      {
        "title": "Experts locaux",
        "desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
        "illustrationClass": "why-illustration-1",
        "icon": "/why-icon-local.svg"
      },
      {
        "title": "Voyages sur mesure",
        "desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
        "illustrationClass": "why-illustration-2",
        "icon": "/why-icon-tailored.svg"
      },
      {
        "title": "Guides privés",
        "desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
        "illustrationClass": "why-illustration-3",
        "icon": "/why-icon-guides.svg"
      },
      {
        "title": "Assistance voyage 24h/24 et 7j/7",
        "desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
        "illustrationClass": "why-illustration-4",
        "icon": "/why-icon-assistance.svg"
      }
    ]
  },
  "circuit_sources_gange_theme_why_indeora": {
    "section": {},
    "heading": {},
    "headerEyebrow": {},
    "headerTitle": {},
    "headerLink": {},
    "grid": {},
    "card": {},
    "icon": {},
    "cardTitle": {},
    "cardDesc": {}
  },
  "circuit_gange_bengale_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "circuit_gange_bengale_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "circuit_gange_bengale_facts": {
    "label1": "RYTHME",
    "value1": "Un fil culturel",
    "label2": "PARCOURS",
    "value2": "Varanasi · Patna · Kolkata",
    "label3": "FORMULE",
    "value3": "Sur mesure · devis personnalisé"
  },
  "circuit_gange_bengale_theme_facts": {
    "section": {},
    "item": {},
    "label": {},
    "value": {},
    "icon": {}
  },
  "circuit_gange_bengale_highlights": {
    "eyebrow": "LES MOMENTS DU VOYAGE",
    "title": "Ce qui donne son caractère au parcours.",
    "items": [
      {
        "num": "01",
        "title": "Varanasi au lever du jour",
        "desc": ""
      },
      {
        "num": "02",
        "title": "Les étapes culturelles du Bihar",
        "desc": ""
      },
      {
        "num": "03",
        "title": "Les quartiers et les saveurs de Kolkata",
        "desc": ""
      }
    ]
  },
  "circuit_gange_bengale_fil_voyage": {
    "title": "L’esprit du voyage.",
    "desc1": "Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.",
    "desc2": "Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues."
  },
  "circuit_gange_bengale_theme_fil_voyage": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "38px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "gap": "7%",
      "width": "100%"
    },
    "title": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "40px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "letterSpacing": "normal",
      "lineHeight": "1.2",
      "margin": "0px",
      "padding": "0px"
    },
    "contentCol": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px"
    },
    "route": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 18px",
      "padding": "0px"
    },
    "desc": {
      "color": "#424e46",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_gange_bengale_rythme": {
    "eyebrow": "LE RYTHME DE CE PARCOURS",
    "title": "Suivre un fleuve, traverser des cultures",
    "desc1": "Les liaisons entre Varanasi, Patna et Kolkata se définissent avec soin. Nous distinguons le temps consacré aux villes de celui nécessaire aux transports.",
    "desc2": "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
  },
  "circuit_gange_bengale_theme_rythme": {
    "section": {
      "backgroundColor": "#ffff",
      "margin": "0px",
      "padding": "45px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "gap": "7%",
      "width": "100%"
    },
    "leftCol": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px"
    },
    "eyebrow": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.3px",
      "lineHeight": "1.6",
      "margin": "0 0 10px",
      "padding": "0px"
    },
    "title": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "39px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "letterSpacing": "normal",
      "lineHeight": "1.2",
      "margin": "0px",
      "padding": "0px"
    },
    "contentCol": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px"
    },
    "desc1": {
      "color": "#424e46",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 18px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424e46",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_gange_bengale_reading_advice": {
    "eyebrow": "POUR PRÉPARER CE PARCOURS",
    "desc": "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.",
    "link1Text": "Choisir la saison",
    "link1Url": "/quand-partir-inde",
    "link2Text": "Comprendre l’accompagnement",
    "link2Url": "/voyage-chauffeur",
    "link3Text": "Préparer le départ",
    "link3Url": "/conseils-pratiques"
  },
  "circuit_gange_bengale_theme_advice": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "28px 7%",
      "border": "1px solid #d1c8b9",
      "borderRadius": "0px",
      "width": "100%"
    },
    "eyebrow": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.3px",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "desc": {
      "color": "#424e46",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "12px 0",
      "padding": "0px",
      "maxWidth": "78ch"
    },
    "nav": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "gap": "12px 28px"
    },
    "link": {
      "color": "#7e6037",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.5",
      "margin": "0px",
      "padding": "8px 0"
    }
  },
  "circuit_gange_bengale_programme": {
    "eyebrow": "LES GRANDES ÉTAPES",
    "title": "Un fil conducteur. ",
    "titleEm": "Votre liberté.",
    "ctaText": "",
    "ctaLink": "",
    "desc": "Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.",
    "days": [
      {
        "dayNumber": "01",
        "title": "Varanasi",
        "desc": "Commencer par les ghats et les quartiers anciens, avec du temps pour regarder la ville vivre."
      },
      {
        "dayNumber": "02",
        "title": "Patna & le Bihar",
        "desc": "Organiser les étapes selon vos intérêts pour l’histoire, les musées et les sites bouddhiques."
      },
      {
        "dayNumber": "03",
        "title": "Kolkata",
        "desc": "Découvrir le patrimoine, les marchés et la cuisine bengalie avec un accompagnement local. Les trajets se répartissent entre route, train et avion selon le programme."
      }
    ]
  },
  "circuit_gange_bengale_theme_programme": {
    "section": {
      "backgroundColor": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "gap": "",
      "width": ""
    },
    "leftCol": {
      "backgroundColor": "",
      "margin": "",
      "padding": ""
    },
    "eyebrow": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "textTransform": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "title": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "cta": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "nav": {
      "backgroundColor": "",
      "margin": "",
      "padding": ""
    },
    "navItem": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "margin": "",
      "padding": ""
    },
    "navItemNumber": {
      "color": "",
      "fontSize": "",
      "fontWeight": ""
    },
    "rightCol": {
      "backgroundColor": "",
      "margin": "",
      "padding": ""
    },
    "dayItem": {
      "backgroundColor": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": ""
    },
    "daySummary": {
      "backgroundColor": "",
      "padding": "",
      "margin": "",
      "gap": ""
    },
    "dayNumber": {
      "color": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": ""
    },
    "dayTitle": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "dayToggle": {
      "color": "",
      "fontSize": ""
    },
    "dayDesc": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "dayNight": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "margin": "",
      "padding": ""
    }
  },
  "circuit_gange_bengale_organisation": {
    "title": "Ce que nous choisissons ensemble.",
    "desc1": "Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.",
    "desc2": "Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite."
  },
  "circuit_gange_bengale_theme_organisation": {
    "section": {
      "backgroundColor": "",
      "padding": "",
      "margin": "",
      "border": "",
      "borderRadius": "",
      "gap": "",
      "width": ""
    },
    "title": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "contentCol": {
      "backgroundColor": "",
      "margin": "",
      "padding": ""
    },
    "desc1": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "desc2": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    }
  },
  "circuit_gange_bengale_logistics": {
    "card1Eyebrow": "HÉBERGEMENTS",
    "card1Title": "Des adresses à votre image.",
    "card1Desc": "Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.",
    "card2Eyebrow": "ACCOMPAGNEMENT",
    "card2Title": "La bonne présence.",
    "card2Desc": "Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.",
    "card3Eyebrow": "BUDGET & PRESTATIONS",
    "card3Title": "Une proposition détaillée.",
    "card3Desc": "Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation."
  },
  "circuit_gange_bengale_theme_logistics": {
    "section": {
      "backgroundColor": "#30332f",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "gap": "27px",
      "width": "100%"
    },
    "card": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px"
    },
    "eyebrow": {
      "color": "#ecc68d",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0 0 14px",
      "padding": "0px"
    },
    "title": {
      "color": "#fff7e8",
      "backgroundColor": "",
      "fontSize": "27px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "letterSpacing": "normal",
      "lineHeight": "1.25",
      "margin": "0 0 10px",
      "padding": "0px"
    },
    "desc": {
      "color": "#f4ebe5",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.8",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_gange_bengale_faq": {
    "eyebrow": "AVANT DE CHOISIR",
    "title": "Questions pour préparer ce voyage.",
    "bottomLinkText": "Toutes les questions fréquentes →",
    "bottomLinkUrl": "/faq",
    "items": [
      {
        "question": "Peut-on modifier les étapes et la durée ?",
        "answer": "Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours."
      },
      {
        "question": "Comment choisir nos hébergements ?",
        "answer": "Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation."
      },
      {
        "question": "Comment connaître le prix et les prestations ?",
        "answer": "Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément."
      }
    ]
  },
  "circuit_gange_bengale_theme_faq": {
    "section": {
      "backgroundColor": "",
      "padding": "",
      "margin": "",
      "border": "",
      "borderRadius": "",
      "width": ""
    },
    "eyebrow": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "textTransform": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "title": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "item": {
      "backgroundColor": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": ""
    },
    "question": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "lineHeight": "",
      "letterSpacing": "",
      "margin": "",
      "padding": ""
    },
    "answer": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "linkWrap": {
      "backgroundColor": "",
      "margin": "",
      "padding": "",
      "textAlign": ""
    },
    "bottomLink": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    }
  },
  "circuit_gange_bengale_related_journeys": {
    "eyebrow": "PROLONGER L’INSPIRATION",
    "title": "D’autres itinéraires à découvrir.",
    "allLinkText": "Toute notre collection →",
    "allLinkUrl": "/voyages",
    "journeys": [
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Aux sources du Gange",
        "desc": "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
        "image": "/varanasi-opt-960.webp",
        "link": "/sources-gange",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Sur les pas du Bouddha",
        "desc": "Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.",
        "image": "/varanasi-opt-960.webp",
        "link": "/sur-les-pas-bouddha",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "De palais en villages.",
        "desc": "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
        "image": "/jaipur-opt-960.webp",
        "link": "/rajasthan",
        "linkText": "Découvrir le parcours →"
      }
    ]
  },
  "circuit_gange_bengale_theme_related_journeys": {
    "section": {
      "backgroundColor": "#fbfaf7",
      "margin": "0px",
      "padding": "48px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0 0 30px",
      "padding": "0px",
      "gap": "20px"
    },
    "headerEyebrow": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.6px",
      "lineHeight": "1.75",
      "margin": "0px",
      "padding": "0px"
    },
    "headerTitle": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "40px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "letterSpacing": "normal",
      "lineHeight": "1.2",
      "margin": "0px",
      "padding": "0px"
    },
    "headerLink": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "500",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "grid": {
      "gap": "28px",
      "margin": "0px",
      "padding": "0px"
    },
    "card": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px"
    },
    "image": {
      "width": "100%",
      "height": "240px",
      "objectFit": "cover",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "cardContent": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "22px 0 28px"
    },
    "cardEyebrow": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.3px",
      "lineHeight": "1.6",
      "margin": "0 0 10px",
      "padding": "0px"
    },
    "cardTitle": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "29px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "letterSpacing": "normal",
      "lineHeight": "1.2",
      "margin": "15px 0",
      "padding": "0px"
    },
    "cardDesc": {
      "color": "#424e46",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.8",
      "margin": "0 0 12px",
      "padding": "0px"
    },
    "cardLink": {
      "color": "#a64e37",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "500",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_gange_bengale_cta": {
    "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
    "title": "Et si nous en parlions ?",
    "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    "buttonText": "Créons votre voyage",
    "buttonLink": "/creer-mon-voyage?envie=Du%20Gange%20au%20Bengale"
  },
  "circuit_gange_bengale_theme_cta": {
    "section": {
      "backgroundColor": "",
      "padding": "",
      "margin": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "textAlign": ""
    },
    "eyebrow": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "textTransform": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "title": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "desc": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "button": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": ""
    }
  },
  "circuit_gange_bengale_why_indeora": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title": "Pourquoi voyager ",
    "titleHighlight": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "features": [
      {
        "title": "Experts locaux",
        "desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
        "illustrationClass": "why-illustration-1",
        "icon": "/why-icon-local.svg"
      },
      {
        "title": "Voyages sur mesure",
        "desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
        "illustrationClass": "why-illustration-2",
        "icon": "/why-icon-tailored.svg"
      },
      {
        "title": "Guides privés",
        "desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
        "illustrationClass": "why-illustration-3",
        "icon": "/why-icon-guides.svg"
      },
      {
        "title": "Assistance voyage 24h/24 et 7j/7",
        "desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
        "illustrationClass": "why-illustration-4",
        "icon": "/why-icon-assistance.svg"
      }
    ]
  },
  "circuit_gange_bengale_theme_why_indeora": {
    "section": {
      "backgroundColor": "#ffffff",
      "padding": "",
      "margin": "",
      "border": "",
      "borderRadius": "",
      "width": ""
    },
    "heading": {
      "backgroundColor": "",
      "margin": "",
      "padding": "",
      "gap": ""
    },
    "headerEyebrow": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "textTransform": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "headerTitle": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "headerLink": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "grid": {
      "gap": "",
      "margin": "",
      "padding": ""
    },
    "card": {
      "backgroundColor": "",
      "padding": "",
      "margin": "",
      "border": "",
      "borderRadius": "",
      "textAlign": ""
    },
    "icon": {
      "width": "",
      "height": "",
      "borderRadius": "",
      "margin": "",
      "padding": "",
      "backgroundColor": ""
    },
    "cardTitle": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "cardDesc": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    }
  },
  "page_voyages_hero": {
    "eyebrow": "LA COLLECTION INDEORA",
    "title": "Des voyages.",
    "description": "Nos itinéraires sont des points de départ. Nous pouvons ajuster la durée, les étapes, les hébergements et les expériences.",
    "image": "/jaipur-opt-1600.webp",
    "imageAlt": "Le Hawa Mahal, façade du palais des Vents à Jaipur",
    "caption": "JAIPUR · RAJASTHAN",
    "breadcrumbHome": "Accueil",
    "breadcrumbCurrent": "Nos voyages",
    "titleItalic": "Votre façon de les vivre.",
    "desc": "Nos itinéraires sont des points de départ. Nous pouvons ajuster la durée, les étapes, les hébergements et les expériences."
  },
  "page_voyages_theme_regions": {
    "north": {}
  },
  "page_voyages_cta": {
    "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
    "title": "Votre histoire reste à écrire.",
    "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
    "buttonText": "PARLONS DE VOTRE VOYAGE",
    "buttonLink": "/creer-mon-voyage",
    "theme": {}
  },
  "page_voyages_why": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title": "Pourquoi voyager ",
    "titleHighlight": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "cards": [
      {
        "title": "Experts locaux",
        "description": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
        "icon": "/why-icon-local.svg"
      },
      {
        "title": "Voyages sur mesure",
        "description": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
        "icon": "/why-icon-tailored.svg"
      },
      {
        "title": "Guides privés",
        "description": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
        "icon": "/why-icon-guides.svg"
      },
      {
        "title": "Assistance voyage 24h/24 et 7j/7",
        "description": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
        "icon": "/why-icon-assistance.svg"
      }
    ],
    "theme": {}
  },
  "page_voyages_showcase": {
    "filterCaption": "Nos voyages personnalisés pour vous",
    "eyebrow": "L’INDE, À VOTRE RYTHME",
    "title": "Une collection.\nMille façons de voyager.",
    "description": "Choisissez un itinéraire, puis imaginons ensemble la façon de le vivre.",
    "trips": [
      {
        "href": "/rajasthan",
        "category": "north",
        "image": "/jaipur-opt-960.webp",
        "eyebrow": "15 jours · Rajasthan",
        "title": "De palais en villages",
        "description": "Une première traversée des palais, lacs et villages.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/parfums-du-sud",
        "category": "south",
        "image": "/kerala-opt-960.webp",
        "eyebrow": "12 jours · Sud",
        "title": "Les parfums du Sud",
        "description": "Du Tamil Nadu aux backwaters.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/triangle-or-tigres",
        "category": "north",
        "image": "/taj-opt-960.webp",
        "eyebrow": "9 jours · Nord",
        "title": "Le Taj Mahal & les tigres",
        "description": "Patrimoine, safari et Rajasthan rural.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/rajasthan-rural",
        "category": "north",
        "image": "/jaipur-opt-960.webp",
        "eyebrow": "18 jours suggérés",
        "title": "Le Rajasthan, à hauteur de village",
        "description": "Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/karnataka",
        "category": "south",
        "image": "/artisan-reference-opt-946.webp",
        "eyebrow": "Durée à ajuster",
        "title": "Le Karnataka, terres de royaumes",
        "description": "Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/ladakh-route",
        "category": "mountain",
        "image": "/ladakh-opt-960.webp",
        "eyebrow": "Un voyage d’altitude",
        "title": "Vers le Ladakh, par la route",
        "description": "Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/ladakh-essentiel",
        "category": "mountain",
        "image": "/ladakh-opt-960.webp",
        "eyebrow": "Lentement, en altitude",
        "title": "Le Ladakh, l’essentiel",
        "description": "Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/sources-gange",
        "category": "culture",
        "image": "/varanasi-opt-960.webp",
        "eyebrow": "Culture & spiritualité",
        "title": "Aux sources du Gange",
        "description": "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/gange-bengale",
        "category": "culture",
        "image": "/varanasi-opt-960.webp",
        "eyebrow": "Un fil culturel",
        "title": "Du Gange au Bengale",
        "description": "Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/kerala-bien-etre",
        "category": "south",
        "image": "/kerala-opt-960.webp",
        "eyebrow": "Nature & bien-être",
        "title": "Le Kerala, prendre soin autrement",
        "description": "Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/sur-les-pas-bouddha",
        "category": "culture",
        "image": "/varanasi-opt-960.webp",
        "eyebrow": "Patrimoine & contemplation",
        "title": "Sur les pas du Bouddha",
        "description": "Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.",
        "link": "Découvrir ce voyage"
      }
    ]
  },
  "page_voyages_regions": {
    "northTitle": "Nord & Rajasthan",
    "northDesc": "Forteresses, cités royales et villages intemporels, un Rajasthan aux multiples visages.",
    "southTitle": "Inde du Sud",
    "southDesc": "Temples millénaires, paysages luxuriants et art de vivre, une Inde tout en douceur.",
    "mountainTitle": "Himalaya & Ladakh",
    "mountainDesc": "Grands espaces, monastères et lacs d’altitude, une autre idée du temps.",
    "cultureTitle": "Gange & cultures",
    "cultureDesc": "Villes sacrées, traditions vivantes et rencontres inspirantes, au fil du fleuve.",
    "trips": [
      {
        "href": "/rajasthan",
        "category": "north",
        "image": "/jaipur-opt-960.webp",
        "eyebrow": "15 jours · Rajasthan",
        "title": "De palais en villages",
        "description": "Une première traversée des palais, lacs et villages.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/parfums-du-sud",
        "category": "south",
        "image": "/kerala-opt-960.webp",
        "eyebrow": "12 jours · Sud",
        "title": "Les parfums du Sud",
        "description": "Du Tamil Nadu aux backwaters.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/triangle-or-tigres",
        "category": "north",
        "image": "/taj-opt-960.webp",
        "eyebrow": "9 jours · Nord",
        "title": "Le Taj Mahal & les tigres",
        "description": "Patrimoine, safari et Rajasthan rural.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/rajasthan-rural",
        "category": "north",
        "image": "/jaipur-opt-960.webp",
        "eyebrow": "18 jours suggérés",
        "title": "Le Rajasthan, à hauteur de village",
        "description": "Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/karnataka",
        "category": "south",
        "image": "/artisan-reference-opt-946.webp",
        "eyebrow": "Durée à ajuster",
        "title": "Le Karnataka, terres de royaumes",
        "description": "Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/ladakh-route",
        "category": "mountain",
        "image": "/ladakh-opt-960.webp",
        "eyebrow": "Un voyage d’altitude",
        "title": "Vers le Ladakh, par la route",
        "description": "Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/ladakh-essentiel",
        "category": "mountain",
        "image": "/ladakh-opt-960.webp",
        "eyebrow": "Lentement, en altitude",
        "title": "Le Ladakh, l’essentiel",
        "description": "Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/sources-gange",
        "category": "culture",
        "image": "/uploads/1795413293945-ChatGPT_Image_Aug_5__2026__04_10_21_PM.png",
        "eyebrow": "Culture & spiritualité",
        "title": "Aux sources du Gange",
        "description": "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/gange-bengale",
        "category": "culture",
        "image": "/varanasi-opt-960.webp",
        "eyebrow": "Un fil culturel",
        "title": "Du Gange au Bengale",
        "description": "Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/kerala-bien-etre",
        "category": "south",
        "image": "/kerala-opt-960.webp",
        "eyebrow": "Nature & bien-être",
        "title": "Le Kerala, prendre soin autrement",
        "description": "Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer.",
        "link": "Découvrir ce voyage"
      },
      {
        "href": "/sur-les-pas-bouddha",
        "category": "culture",
        "image": "/varanasi-opt-960.webp",
        "eyebrow": "Patrimoine & contemplation",
        "title": "Sur les pas du Bouddha",
        "description": "Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.",
        "link": "Découvrir ce voyage"
      }
    ]
  },
  "circuit_kerala_bien_etre_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "circuit_kerala_bien_etre_facts": {
    "label1": "RYTHME",
    "value1": "Nature & bien-être",
    "label2": "PARCOURS",
    "value2": "Kochi · Backwaters · Marari",
    "label3": "FORMULE",
    "value3": "Sur mesure · devis personnalisé"
  },
  "circuit_kerala_bien_etre_chapters": {
    "link1": "L’essentiel",
    "link2": "Le parcours détaillé",
    "link3": "Votre confort",
    "link4": "D’autres idées de voyage",
    "link5": "Personnaliser ce voyage"
  },
  "circuit_kerala_bien_etre_fil_voyage": {
    "title": "L’esprit du voyage.",
    "desc1": "Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.",
    "desc2": "Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues."
  },
  "circuit_kerala_bien_etre_rythme": {
    "eyebrow": "LE RYTHME DE CE PARCOURS",
    "title": "Faire une place au repos",
    "desc1": "Les journées libres et les déplacements courts donnent le ton du séjour. Tout programme de soins est défini avec l’établissement retenu, selon vos besoins et ses disponibilités.",
    "desc2": "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
  },
  "circuit_kerala_bien_etre_programme": {
    "eyebrow": "LES GRANDES ÉTAPES",
    "title": "Un fil conducteur. ",
    "titleEm": "Votre liberté.",
    "ctaText": "",
    "ctaLink": "",
    "desc": "Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.",
    "days": [
      {
        "dayNumber": "01",
        "title": "Kochi",
        "desc": "S’installer, explorer Fort Kochi et prendre le temps de découvrir ses quartiers."
      },
      {
        "dayNumber": "02",
        "title": "Backwaters",
        "desc": "Choisir entre une navigation et une adresse au bord de l’eau. Le confort, la durée et les prestations sont précisés avant réservation."
      },
      {
        "dayNumber": "03",
        "title": "Marari",
        "desc": "Terminer par quelques jours de repos. Les séances de yoga ou un séjour ayurvédique se discutent avec des professionnels qualifiés et ne constituent pas une promesse de traitement."
      }
    ]
  },
  "circuit_sur_les_pas_bouddha_hero": {
    "eyebrow": "VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE",
    "title": "Sur les pas du Bouddha",
    "subtitle": "Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.",
    "desc": "Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.",
    "image": "/varanasi-opt-1600.webp"
  },
  "circuit_sur_les_pas_bouddha_theme_hero": {
    "section": {
      "backgroundColor": "",
      "margin": "-102px 0 0 0",
      "padding": "0px",
      "border": "",
      "borderRadius": "",
      "width": "100%",
      "height": "620px"
    },
    "image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover",
      "objectPosition": "center",
      "margin": "0px",
      "padding": "0px",
      "borderRadius": ""
    },
    "breadcrumbs": {
      "color": "#f5f0e5",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "width": "",
      "maxWidth": "900px"
    },
    "eyebrow": {
      "color": "#ead2a3",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.8px",
      "lineHeight": "1.6",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "title": {
      "color": "#fff8e9",
      "backgroundColor": "",
      "fontSize": "68px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-1px",
      "lineHeight": "1.12",
      "margin": "0 0 24px",
      "padding": "0px"
    },
    "desc": {
      "color": "#f4f1e9",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_sur_les_pas_bouddha_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "circuit_sur_les_pas_bouddha_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "circuit_sur_les_pas_bouddha_facts": {
    "label1": "RYTHME",
    "value1": "Patrimoine & contemplation",
    "label2": "PARCOURS",
    "value2": "Delhi · Bodhgaya · Varanasi · Sarnath · Agra · Delhi",
    "label3": "FORMULE",
    "value3": "Sur mesure · devis personnalisé"
  },
  "circuit_sur_les_pas_bouddha_theme_facts": {
    "section": {
      "backgroundColor": "#303637",
      "margin": "0px",
      "padding": "24px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "gap": "30px",
      "width": "100%"
    },
    "item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "textAlign": "left"
    },
    "label": {
      "color": "#e8c28a",
      "fontSize": "9px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "1.4px",
      "lineHeight": "1.6",
      "textTransform": "uppercase",
      "margin": "0 0 4px"
    },
    "value": {
      "color": "#fff8e9",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.4",
      "margin": "0px"
    },
    "icon": {
      "color": "#e8c28a",
      "width": "20px",
      "height": "20px"
    }
  },
  "circuit_sur_les_pas_bouddha_chapters": {
    "link1": "L’essentiel",
    "link2": "Le parcours détaillé",
    "link3": "Votre confort",
    "link4": "D’autres idées de voyage",
    "link5": "Personnaliser ce voyage"
  },
  "circuit_sur_les_pas_bouddha_theme_chapters": {},
  "circuit_sur_les_pas_bouddha_highlights": {
    "eyebrow": "LES MOMENTS DU VOYAGE",
    "title": "Ce qui donne \nson caractère au parcours.",
    "item1Number": "01",
    "item1Text": "Les lieux de pèlerinage de Bodhgaya",
    "item2Number": "02",
    "item2Text": "Le patrimoine de Sarnath",
    "item3Number": "03",
    "item3Text": "Varanasi et une étape au Taj Mahal"
  },
  "circuit_sur_les_pas_bouddha_theme_highlights": {},
  "circuit_sur_les_pas_bouddha_fil_voyage": {
    "title": "L’esprit du voyage.",
    "desc1": "Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.",
    "desc2": "Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues."
  },
  "circuit_sur_les_pas_bouddha_theme_fil_voyage": {},
  "circuit_sur_les_pas_bouddha_rythme": {
    "eyebrow": "LE RYTHME DE CE PARCOURS",
    "title": "Un voyage de transmission",
    "desc1": "Donner du temps à Bodhgaya et Sarnath permet de découvrir les lieux au-delà d’une simple visite. Les moments de recueillement restent libres et respectent les usages locaux.",
    "desc2": "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
  },
  "circuit_sur_les_pas_bouddha_theme_rythme": {},
  "circuit_sur_les_pas_bouddha_reading_advice": {
    "eyebrow": "POUR PRÉPARER CE PARCOURS",
    "desc": "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.",
    "link1Text": "Choisir la saison",
    "link1Url": "/quand-partir-inde",
    "link2Text": "Comprendre l’accompagnement",
    "link2Url": "/voyage-chauffeur",
    "link3Text": "Préparer le départ",
    "link3Url": "/conseils-pratiques"
  },
  "circuit_sur_les_pas_bouddha_theme_advice": {},
  "circuit_sur_les_pas_bouddha_programme": {
    "eyebrow": "LES GRANDES ÉTAPES",
    "title": "Un fil conducteur. ",
    "titleEm": "Votre liberté.",
    "desc": "Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.",
    "days": [
      {
        "dayNumber": "01",
        "title": "Delhi & Bodhgaya",
        "desc": "Rejoindre Bodhgaya et découvrir les lieux de pèlerinage avec un guide."
      },
      {
        "dayNumber": "02",
        "title": "Varanasi & Sarnath",
        "desc": "Relier la vie du Gange au patrimoine bouddhique de Sarnath, en conservant des temps de pause."
      },
      {
        "dayNumber": "03",
        "title": "Agra & Delhi",
        "desc": "Ajouter une étape au Taj Mahal si vous souhaitez associer cette découverte au patrimoine moghol. Les vols et les trains se définissent selon vos dates."
      }
    ]
  },
  "circuit_sur_les_pas_bouddha_theme_programme": {},
  "circuit_sur_les_pas_bouddha_organisation": {
    "title": "Ce que nous choisissons ensemble.",
    "desc1": "Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.",
    "desc2": "Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite."
  },
  "circuit_sur_les_pas_bouddha_theme_organisation": {},
  "circuit_sur_les_pas_bouddha_logistics": {
    "card1Eyebrow": "HÉBERGEMENTS",
    "card1Title": "Des adresses à votre image.",
    "card1Desc": "Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.",
    "card2Eyebrow": "ACCOMPAGNEMENT",
    "card2Title": "La bonne présence.",
    "card2Desc": "Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.",
    "card3Eyebrow": "BUDGET & PRESTATIONS",
    "card3Title": "Une proposition détaillée.",
    "card3Desc": "Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation."
  },
  "circuit_sur_les_pas_bouddha_theme_logistics": {},
  "circuit_sur_les_pas_bouddha_faq": {
    "eyebrow": "AVANT DE CHOISIR",
    "title": "Questions pour préparer ce voyage.",
    "items": [
      {
        "question": "Peut-on modifier les étapes et la durée ?",
        "answer": "Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours."
      },
      {
        "question": "Comment choisir nos hébergements ?",
        "answer": "Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation."
      },
      {
        "question": "Comment connaître le prix et les prestations ?",
        "answer": "Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément."
      }
    ],
    "bottomLinkText": "Toutes les questions fréquentes →",
    "bottomLinkUrl": "/faq"
  },
  "circuit_sur_les_pas_bouddha_theme_faq": {},
  "circuit_sur_les_pas_bouddha_related_journeys": {
    "eyebrow": "PROLONGER L’INSPIRATION",
    "title": "D’autres itinéraires\nà découvrir.",
    "allLinkText": "Toute notre collection →",
    "allLinkUrl": "/voyages",
    "journeys": [
      {
        "image": "/varanasi-opt-960.webp",
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Aux sources du Gange",
        "desc": "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
        "linkText": "Découvrir le parcours →",
        "link": "/sources-gange"
      },
      {
        "image": "/varanasi-opt-960.webp",
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Du Gange au Bengale",
        "desc": "Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.",
        "linkText": "Découvrir le parcours →",
        "link": "/gange-bengale"
      },
      {
        "image": "/jaipur-opt-960.webp",
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "De palais en villages.",
        "desc": "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
        "linkText": "Découvrir le parcours →",
        "link": "/rajasthan"
      }
    ]
  },
  "circuit_sur_les_pas_bouddha_theme_related_journeys": {},
  "circuit_sur_les_pas_bouddha_cta": {
    "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
    "title": "Et si nous en parlions ?",
    "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    "buttonText": "Créons votre voyage",
    "buttonLink": "/creer-mon-voyage?envie=Sur%20les%20pas%20du%20Bouddha"
  },
  "circuit_sur_les_pas_bouddha_theme_cta": {},
  "circuit_sur_les_pas_bouddha_why_indeora": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title": "Pourquoi voyager ",
    "titleHighlight": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "features": [
      {
        "title": "Experts locaux",
        "desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
        "illustrationClass": "why-illustration-1",
        "icon": "/why-icon-local.svg"
      },
      {
        "title": "Voyages sur mesure",
        "desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
        "illustrationClass": "why-illustration-2",
        "icon": "/why-icon-tailored.svg"
      },
      {
        "title": "Guides privés",
        "desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
        "illustrationClass": "why-illustration-3",
        "icon": "/why-icon-guides.svg"
      },
      {
        "title": "Assistance voyage 24h/24 et 7j/7",
        "desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
        "illustrationClass": "why-illustration-4",
        "icon": "/why-icon-assistance.svg"
      }
    ]
  },
  "circuit_sur_les_pas_bouddha_theme_why_indeora": {},
  "circuit_rajasthan_rural_theme_hero": {
    "section": {
      "backgroundColor": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "100%",
      "height": "710px"
    },
    "image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover",
      "objectPosition": "center",
      "margin": "",
      "padding": "",
      "borderRadius": ""
    },
    "breadcrumbs": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "content": {
      "backgroundColor": "",
      "margin": "",
      "padding": "",
      "width": "",
      "maxWidth": ""
    },
    "eyebrow": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "textTransform": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "title": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "textTransform": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    },
    "desc": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "textTransform": "",
      "letterSpacing": "",
      "lineHeight": "",
      "margin": "",
      "padding": ""
    }
  },
  "circuit_rajasthan_rural_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "circuit_rajasthan_rural_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "circuit_rajasthan_rural_theme_facts": {
    "section": {
      "backgroundColor": "#303637",
      "margin": "0px",
      "padding": "24px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "gap": "30px",
      "width": "100%"
    },
    "item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "textAlign": "left"
    },
    "label": {
      "color": "#e8c28a",
      "fontSize": "9px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "1.4px",
      "lineHeight": "1.6",
      "textTransform": "uppercase",
      "margin": "0 0 4px"
    },
    "value": {
      "color": "#fff8e9",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "",
      "letterSpacing": "normal",
      "lineHeight": "1.4",
      "margin": "0px"
    },
    "icon": {
      "color": "#e8c28a",
      "width": "20px",
      "height": "20px"
    }
  },
  "circuit_rajasthan_rural_chapters": {
    "link1": "L’essentiel",
    "link2": "Le parcours détaillé",
    "link3": "Votre confort",
    "link4": "D’autres idées de voyage",
    "link5": "Personnaliser ce voyage"
  },
  "circuit_rajasthan_rural_theme_chapters": {
    "nav": {
      "backgroundColor": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "gap": "",
      "width": ""
    },
    "link": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "padding": "",
      "border": "",
      "borderRadius": ""
    },
    "ctaLink": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "letterSpacing": "",
      "padding": "",
      "border": "",
      "borderRadius": ""
    }
  },
  "circuit_rajasthan_rural_highlights": {
    "eyebrow": "LES MOMENTS DU VOYAGE",
    "title": "Ce qui donne son caractère au parcours.",
    "item1Number": "01",
    "item1Text": "Le désert de Raisar et les villages",
    "item2Number": "02",
    "item2Text": "Les paysages de l’Aravalli",
    "item3Number": "03",
    "item3Text": "Bundi, les parcs et le Rajasthan rural",
    "items": [
      {
        "number": "01",
        "title": "Le désert de Raisar et les villages"
      },
      {
        "number": "02",
        "title": "Les paysages de l’Aravalli"
      },
      {
        "number": "03",
        "title": "Bundi, les parcs et le Rajasthan rural"
      }
    ]
  },
  "circuit_rajasthan_rural_theme_highlights": {},
  "circuit_rajasthan_rural_fil_voyage": {
    "title": "L’esprit du voyage.",
    "desc1": "Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.",
    "desc2": "Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues."
  },
  "circuit_rajasthan_rural_theme_fil_voyage": {},
  "circuit_rajasthan_rural_rythme": {
    "eyebrow": "LE RYTHME DE CE PARCOURS",
    "title": "Les rencontres et la nature",
    "desc1": "Donner du temps aux villages et aux paysages. Les observations d’animaux dépendent des conditions et des possibilités locales ; elles ne sont jamais garanties.",
    "desc2": "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
  },
  "circuit_rajasthan_rural_theme_rythme": {},
  "circuit_rajasthan_rural_reading_advice": {
    "eyebrow": "POUR PRÉPARER CE PARCOURS",
    "desc": "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.",
    "link1Text": "Choisir la saison",
    "link1Url": "/quand-partir-inde",
    "link2Text": "Comprendre l’accompagnement",
    "link2Url": "/voyage-chauffeur",
    "link3Text": "Préparer le départ",
    "link3Url": "/conseils-pratiques"
  },
  "circuit_rajasthan_rural_theme_advice": {},
  "circuit_rajasthan_rural_programme": {
    "eyebrow": "LES GRANDES ÉTAPES",
    "title": "Un fil conducteur. ",
    "titleHighlight": "Votre liberte.",
    "desc": "Les nuits, les liaisons et le programme quotidien seront precises dans votre devis.",
    "ctaText": "",
    "ctaLink": "",
    "days": [
      {
        "number": "01",
        "title": "Delhi & Mandawa",
        "desc": "Arriver doucement puis rejoindre le Shekhawati et ses havelis peintes."
      },
      {
        "number": "02",
        "title": "Raisar, Phalodi & Kheechan",
        "desc": "Traverser le désert, découvrir les villages et observer les oiseaux lorsque la saison s’y prête."
      },
      {
        "number": "03",
        "title": "Bishnoi & Ranakpur",
        "desc": "Rencontrer les communautés locales avec un accompagnateur, puis rejoindre les collines de l’Aravalli. Une sortie nature se prépare selon les conditions et les disponibilités."
      },
      {
        "number": "04",
        "title": "Udaipur, Chittorgarh & Menal",
        "desc": "Alterner les rives du lac, les forteresses et une halte à Menal pour donner de l’espace au voyage."
      },
      {
        "number": "05",
        "title": "Bundi, Ranthambore & Pachewar",
        "desc": "Explorer Bundi, prévoir des safaris réservés à l’avance et retrouver le Rajasthan rural. L’observation des animaux reste aléatoire."
      },
      {
        "number": "06",
        "title": "Jaipur, Bharatpur & Agra",
        "desc": "Terminer par Jaipur, une étape nature à Bharatpur selon la saison et le Taj Mahal, avant le retour à Delhi."
      }
    ]
  },
  "circuit_rajasthan_rural_theme_programme": {},
  "circuit_rajasthan_rural_organisation": {
    "title": "Ce que nous choisissons ensemble.",
    "desc1": "Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.",
    "desc2": "Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite."
  },
  "circuit_rajasthan_rural_theme_organisation": {},
  "circuit_rajasthan_rural_logistics": {
    "card1Eyebrow": "HÉBERGEMENTS",
    "card1Title": "Des adresses à votre image.",
    "card1Desc": "Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.",
    "card2Eyebrow": "ACCOMPAGNEMENT",
    "card2Title": "La bonne présence.",
    "card2Desc": "Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.",
    "card3Eyebrow": "BUDGET & PRESTATIONS",
    "card3Title": "Une proposition détaillée.",
    "card3Desc": "Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation."
  },
  "circuit_rajasthan_rural_faq": {
    "eyebrow": "AVANT DE CHOISIR",
    "title": "Questions pour pr??parer ce voyage.",
    "bottomLinkText": "Toutes les questions fr??quentes ???",
    "bottomLinkUrl": "/faq",
    "items": [
      {
        "question": "Peut-on modifier les ??tapes et la dur??e ?",
        "answer": "Oui. Vous pouvez ajouter une nuit, r??duire les ??tapes ou pr??voir davantage de temps libre. Nous v??rifions la coh??rence des distances et des liaisons avant de vous proposer le nouveau parcours."
      },
      {
        "question": "Quelle est la meilleure saison pour ce circuit ?",
        "answer": "Le circuit est con??u pour ??tre r??alis?? d'octobre ?? mars, lorsque les temp??ratures sont agr??ables. En ??t??, la chaleur peut ??tre intense. La mousson, de juillet ?? septembre, est d??conseill??e pour les zones d??sertiques."
      },
      {
        "question": "Les safaris ?? Ranthambore sont-ils garantis ?",
        "answer": "Non. Les safaris en zone c??ur de parc sont soumis ?? tirage au sort et doivent ??tre r??serv??s des mois ?? l'avance. Nous vous conseillons sur les meilleures options et zones tampons disponibles."
      },
      {
        "question": "Ce circuit convient-il aux familles avec enfants ?",
        "answer": "Oui, sous r??serve d'adapter le rythme. Nous pouvons all??ger les journ??es de trajet, privil??gier des h??bergements adapt??s et ajouter des activit??s adapt??es aux plus jeunes."
      }
    ]
  },
  "circuit_rajasthan_rural_related_journeys": {
    "eyebrow": "PROLONGER L’INSPIRATION",
    "title": "D’autres itinéraires à découvrir.",
    "allLinkText": "Toute notre collection →",
    "allLinkUrl": "/voyages",
    "journeys": [
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "De palais en villages.",
        "desc": "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
        "image": "/jaipur-opt-960.webp",
        "link": "/rajasthan-rural",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Taj Mahal & les tigres.",
        "desc": "Neuf jours entre patrimoine moghol, jungle et villages du Rajasthan.",
        "image": "/taj-opt-960.webp",
        "link": "/triangle-or-tigres",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Les parfums du Sud.",
        "desc": "Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape.",
        "image": "/south-reference-opt-942.webp",
        "link": "/parfums-du-sud",
        "linkText": "Découvrir le parcours →"
      }
    ]
  },
  "inspirations_hero": {
    "eyebrow": "INSPIRATIONS DE VOYAGE EN INDE",
    "title": "L'Inde se vit aussi\nau rythme de ses fêtes.",
    "subtitle": "Des couleurs du printemps aux lumières de l'automne : trouvez une émotion, nous imaginons le voyage autour.",
    "desc": "Des couleurs du printemps aux lumières de l'automne : trouvez une émotion, nous imaginons le voyage autour.",
    "image": "/varanasi-opt-1600.webp",
    "imageAlt": "L'Inde se vit aussi au rythme de ses fêtes.",
    "breadcrumbs": "Festivals en Inde — inspirations de voyage"
  },
  "inspirations_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L'Inde commence là où les itinéraires s'arrêtent.",
    "text": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "inspirations_festival_intro": {
    "eyebrow": "FESTIVALS DE L'INDE · HISTOIRE ET VIE LOCALE",
    "title": "Comprendre une fête, c'est\nentrer dans une culture.",
    "para1": "En Inde, une fête peut réunir plusieurs histoires : un récit religieux, le retour d'une saison, un moment de l'histoire d'une communauté et les habitudes d'une famille. Les lumières de Diwali, les fleurs d'Onam ou les couleurs de Holi sont des signes visibles. Derrière eux, il y a des préparatifs, des savoir-faire, des repas et des gestes transmis. Les comprendre rend le voyage plus intéressant que la seule recherche d'une belle photographie.",
    "para2": "Nos guides présentent dix célébrations, avec leur nom, leur sens, leurs origines et leurs façons d'être vécues. Ils distinguent les récits traditionnels des événements historiques et les pratiques religieuses des manifestations organisées. Les régions ne célèbrent pas toutes une fête de la même manière : choisir une ville, un quartier ou une rencontre familiale change l'expérience.",
    "items": [
      {
        "title": "Les saisons et les récoltes",
        "text": "Uttarayan, Baisakhi et Onam relient la fête aux cycles de la nature et à la vie agricole. Le calendrier, la cuisine et les retrouvailles permettent de lire ces liens, même lors d'une célébration en ville."
      },
      {
        "title": "Les récits et la foi",
        "text": "Holi, Diwali, Durga Puja et Buddha Purnima donnent une place aux récits et à la dévotion. Les temples, les maisons et les lieux de pèlerinage proposent des expériences différentes, avec leurs règles propres."
      },
      {
        "title": "Les arts et les rencontres",
        "text": "Le Festival du désert, la foire de Pushkar et la Journée du yoga font découvrir des pratiques dans des cadres très différents. Un événement culturel, une foire et une journée internationale n'ont pas la même origine."
      }
    ]
  },
  "page_holi_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Holi, le printemps en couleurs",
    "image": "/holi-opt-1600.webp",
    "imageAlt": "Holi, le printemps en couleurs",
    "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    "title": "Holi, le printemps\nen couleurs",
    "desc": "La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations."
  },
  "page_uttarakhand_guide": {
    "title": "Uttarakhand",
    "tagline": "Des rives du Gange aux vallées himalayennes.",
    "description": "L’Uttarakhand comprend des basses vallées, des villes de pèlerinage et des reliefs de haute montagne. Un séjour doit choisir son altitude et son rythme avant de choisir une longue liste de lieux.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-uttarakhand-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Garhwal et le Kumaon proposent deux grandes portes d’entrée vers l’Uttarakhand. Sanctuaires, confluences et paysages de montagne relient les récits de pèlerinage aux modes de vie, avec des parcours qui ne se construisent pas tous de la même manière.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-uttarakhand-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Har ki Pauri, à Haridwar",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_holi_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_holi_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "page_holi_theme_hero": {
    "section": {
      "backgroundColor": "",
      "margin": "-102px 0 0 0",
      "padding": "0px",
      "border": "",
      "borderRadius": "",
      "width": "100%",
      "height": "620px"
    },
    "image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover",
      "objectPosition": "center",
      "margin": "0px",
      "padding": "0px"
    },
    "breadcrumbs": {
      "color": "#f5f0e5",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "width": "",
      "maxWidth": "900px"
    },
    "eyebrow": {
      "color": "#ead2a3",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.8px",
      "lineHeight": "1.6",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "title": {
      "color": "#fff8e9",
      "backgroundColor": "",
      "fontSize": "68px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-1px",
      "lineHeight": "1.12",
      "margin": "0 0 24px",
      "padding": "0px"
    },
    "desc": {
      "color": "#f4f1e9",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_holi_nav": [
    {
      "label": "Origines",
      "url": "#origines"
    },
    {
      "label": "Quand",
      "url": "#quand"
    },
    {
      "label": "Traditions",
      "url": "#traditions"
    },
    {
      "label": "Importance",
      "url": "#importance"
    },
    {
      "label": "Saveurs",
      "url": "#saveurs"
    },
    {
      "label": "Le déroulement",
      "url": "#le-deroulement"
    },
    {
      "label": "Les lieux",
      "url": "#les-lieux"
    },
    {
      "label": "Repères pratiques",
      "url": "#reperes-pratiques"
    },
    {
      "label": "Votre visite",
      "url": "#votre-visite"
    },
    {
      "label": "Sources officielles",
      "url": "#sources-officielles"
    }
  ],
  "page_holi_theme_nav": {
    "nav": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "20px 24px"
    },
    "link": {
      "color": "#555d55",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.5",
      "margin": "0px",
      "padding": "0px 0 2px"
    }
  },
  "page_baisakhi_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Baisakhi, le Punjab en fête — voyage autour des festivals en Inde",
    "image": "/artisan-reference-opt-946.webp",
    "imageAlt": "Artisan imprimant un tissu, illustration des savoir-faire indiens",
    "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    "title": "Baisakhi, le Punjab en fête",
    "desc": "Une fête liée aux récoltes et à l’histoire sikhe, qui invite à découvrir le Punjab et Amritsar avec un regard attentif."
  },
  "page_yoga_day_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Le yoga au bord du Gange — voyage autour des festivals en Inde",
    "image": "/rishikesh-source-opt-1200.webp",
    "imageAlt": "Pratique du yoga face au Gange et au pont de Rishikesh",
    "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    "title": "Le yoga au bord du Gange",
    "desc": "Un temps pour découvrir la pratique du yoga dans son contexte indien, au-delà d’une simple séance."
  },
  "page_diwali_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Diwali, une Inde de lumière — voyage autour des festivals en Inde",
    "image": "/varanasi-opt-1600.webp",
    "imageAlt": "Diwali, une Inde de lumière",
    "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    "title": "Diwali, une Inde de lumière",
    "desc": "La fête des lumières se déploie dans les maisons, les rues et les lieux de pratique. Ses traditions varient selon les régions."
  },
  "page_pushkar_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Pushkar, le Rajasthan se rassemble — voyage autour des festivals en Inde",
    "image": "/indeora-history-original-opt-1200.webp",
    "imageAlt": "Un chamelier au bord de l’eau au coucher du soleil, photographie du site Indeora",
    "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    "title": "Pushkar, le Rajasthan se rassemble",
    "desc": "La foire et le pèlerinage de Pushkar réunissent plusieurs facettes du Rajasthan. Le voyage demande de distinguer les manifestations et les temps religieux."
  },
  "page_holi_theme_guide_intro": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "80px 5vw 40px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "0px"
    },
    "container": {
      "backgroundColor": "transparent",
      "margin": "0 auto",
      "padding": "0px",
      "width": "100%",
      "maxWidth": "1200px"
    },
    "eyebrow": {
      "color": "#767676",
      "backgroundColor": "",
      "fontSize": "13px",
      "fontWeight": "600",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.5px",
      "lineHeight": "1.6",
      "margin": "0 0 24px",
      "padding": "0px"
    },
    "title": {
      "color": "#242727",
      "backgroundColor": "",
      "fontSize": "42px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.2",
      "margin": "0 0 24px",
      "padding": "0px"
    },
    "desc": {
      "color": "#555d55",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.8",
      "margin": "0 0 48px",
      "padding": "0px"
    },
    "factsContainer": {
      "backgroundColor": "transparent",
      "margin": "0 0 48px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "gap": "40px"
    },
    "factItem": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px"
    },
    "factLabel": {
      "color": "#767676",
      "backgroundColor": "",
      "fontSize": "13px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "factValue": {
      "color": "#555d55",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_holi_theme_region": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "36px 7%",
      "border": "1px solid #e0e2de",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "48px"
    },
    "heading": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "title": {
      "color": "#303637",
      "backgroundColor": "",
      "fontSize": "36px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-0.3px",
      "lineHeight": "1.28",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "photo": {
      "margin": "22px 0 0",
      "padding": "0px",
      "width": "100%",
      "maxWidth": "none"
    },
    "image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "objectPosition": "center",
      "borderRadius": "0px",
      "margin": "0px",
      "padding": "0px"
    },
    "caption": {
      "color": "#69716b",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.65",
      "margin": "0px",
      "padding": "10px 0 0"
    },
    "content": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "100%",
      "maxWidth": ""
    },
    "desc1": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0 0 20px",
      "padding": "0px"
    },
    "desc2": {
      "color": "#424a46",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_holi_region": {
    "title": "Holi, le printemps en couleurs.",
    "image": "/holi-opt-1600.webp",
    "imageAlt": "Holi, le printemps en couleurs",
    "caption": "",
    "desc1": "La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations.",
    "desc2": "Les dates de l’année, les lieux de célébration et les disponibilités sont vérifiés avant de construire le parcours."
  },
  "page_holi_articles": {
    "origines": {
      "eyebrow": "HOLI",
      "title": "Le nom, les origines et les récits.",
      "desc1": "Holi est une fête hindoue du printemps, connue pour les poudres colorées échangées entre proches. Son nom est traditionnellement rapproché de Holika. Dans un récit largement transmis, le roi Hiranyakashipu exige que son fils Prahlad renonce à sa dévotion envers Vishnu. Holika tente de le détruire dans un feu : Prahlad survit, tandis qu'elle périt. Ce récit religieux exprime la victoire de la foi et du bien sur l'abus de pouvoir ; ce n'est pas un événement historique daté.",
      "desc2": "Dans le Braj, autour de Mathura et de Vrindavan, les célébrations évoquent aussi Krishna et Radha. Les jeux de couleurs y prennent une dimension affective et dévotionnelle. Plusieurs traditions se rencontrent donc sous un même nom : raconter Holi uniquement comme une bataille de poudre ferait oublier ses récits, son caractère saisonnier et ses liens familiaux."
    },
    "quand": {
      "eyebrow": "HOLI",
      "title": "Quand la fête a-t-elle lieu ?",
      "desc": "Holi suit le calendrier lunaire, autour de la pleine lune du mois de Phalguna, généralement en février ou mars. Le feu de Holika Dahan précède le jour principal des couleurs. Dans le Braj, certains événements commencent bien avant celui-ci et possèdent leur propre calendrier. Il faut choisir la date d'une célébration précise, et pas seulement celle du jour férié national."
    },
    "traditions": {
      "eyebrow": "HOLI",
      "title": "Ce que l'on peut voir et comprendre.",
      "image": "/holi-opt-960.webp",
      "imageAlt": "Holi : une célébration de couleurs et de rencontres",
      "captionText": "Holi : une célébration de couleurs et de rencontres.",
      "authorName": "Imghosh anjan",
      "authorLink": "#",
      "licenseName": "CC BY-SA 4.0",
      "licenseLink": "#",
      "captionNote": "WebP, sans recadrage.",
      "desc": "La veille, les feux rassemblent les habitants autour de Holika Dahan. Le lendemain, le gulal, poudre colorée, les jeux d'eau et la musique donnent à la fête une autre énergie. Selon le lieu, on observe des chants de temple, des rencontres de voisinage ou des rassemblements publics. Les coutumes du Braj diffèrent d'une célébration dans une famille du Rajasthan : on ne retrouve pas tous les rites partout."
    },
    "importance": {
      "eyebrow": "HOLI",
      "title": "Pourquoi cette fête compte.",
      "desc": "Le renouveau du printemps rejoint l'idée de se retrouver et de laisser derrière soi les tensions du passé. Pour le visiteur, l'intérêt est de comprendre à qui les gestes s'adressent : une couleur sur le visage peut accompagner une salutation, un jeu entre amis ou un moment de dévotion. La fête permet de découvrir une sociabilité, au-delà des images spectaculaires."
    },
    "saveurs": {
      "eyebrow": "HOLI",
      "title": "Les saveurs et les moments de partage.",
      "desc": "Les gujiyas, petits chaussons sucrés, et le thandai, boisson aux fruits secs et aux épices, font partie des saveurs associées à Holi dans le Nord. Les recettes changent selon les familles. Demandez la composition du thandai : certaines versions contiennent du bhang, une préparation à base de cannabis. Un atelier de pâtisserie ou une dégustation sans bhang permet de découvrir la fête autrement."
    },
    "deroulement": {
      "eyebrow": "HOLI",
      "title": "Les deux temps de Holi",
      "sub1_title": "Avant les couleurs : Holika Dahan",
      "sub1_desc": "Le feu de la veille donne un sens au lendemain. Il renvoie au récit de Prahlad, enfant fidèle à Vishnu malgré les menaces de son père, et de Holika, dont la protection contre le feu ne la sauve pas. Dans cette tradition, la dévotion triomphe de l'arrogance. Observer le rassemblement avec un guide permet de comprendre les offrandes et les gestes, sans se placer au milieu du rite.",
      "sub2_title": "Le lendemain : se retrouver",
      "sub2_desc": "Le jour des couleurs, l'espace ordinaire change : voisins, proches et amis se saluent autrement. Il est possible de partager la fête sans entrer dans un grand rassemblement. Une cour, un jardin ou une rencontre préparée conviennent mieux aux personnes qui souhaitent comprendre les coutumes et garder un moment calme. La participation reste un choix : on demande avant de toucher le visage ou de lancer de l'eau.",
      "sub3_title": "Après la fête : retrouver la ville",
      "sub3_desc": "Ne prévoyez pas une succession de visites de monuments immédiatement après les couleurs. Laissez un temps pour vous laver, vous reposer et changer de vêtements. Les circulations et les ouvertures peuvent être différentes ce jour-là. Le voyage gagne à inclure la préparation et le lendemain : les conversations sur la fête éclairent souvent ce que l'on vient de voir."
    },
    "lieux": {
      "eyebrow": "HOLI",
      "title": "Une fête, plusieurs régions",
      "sub1_title": "Mathura et Vrindavan",
      "sub1_desc": "Le Braj est associé à l'enfance et aux récits de Krishna. Les temples et les villages ont leurs propres célébrations : chants, fleurs, couleurs et rassemblements peuvent se succéder sur plusieurs jours. Barsana est connue pour Lathmar Holi, une tradition de jeu rituel qui ne ressemble pas à une simple fête de rue. Les foules y sont importantes ; choisir le lieu exact compte autant que choisir la date.",
      "sub2_title": "Rajasthan et Bengale",
      "sub2_desc": "Au Rajasthan, une expérience avec des habitants permet de découvrir les préparatifs et les salutations sans réduire Holi à la photographie. Au Bengale, Dol et certaines fêtes du printemps donnent une place particulière aux chants et à la dévotion. Ces variantes ne sont pas interchangeables : demandez quel événement sera réellement accessible, à quel moment et avec quel accompagnement."
    },
    "reperes": {
      "eyebrow": "HOLI",
      "title": "Les mots et les questions de la fête",
      "sub1_title": "Gulal, gujiya, thandai",
      "sub1_desc": "Gulal désigne la poudre colorée ; gujiya, un chausson sucré fréquent dans les célébrations du Nord ; thandai, une boisson à base de lait, de fruits à coque et d'épices. Demandez une version sans bhang, car certaines préparations en contiennent. Les recettes varient et les produits laitiers nécessitent les mêmes précautions alimentaires que durant le reste du voyage.",
      "sub2_title": "Peut-on venir avec des enfants ?",
      "sub2_desc": "Une rencontre privée ou un petit événement organisé est généralement plus facile à adapter qu'une foule dense. Avant de choisir, précisez les âges, la tolérance au bruit et le souhait de participer ou seulement regarder. Prévoyez un lieu où se retirer, protégez les yeux et les appareils, et évitez de tester des poudres dont la composition est inconnue."
    },
    "visite": {
      "eyebrow": "HOLI",
      "title": "Vivre la fête à votre rythme.",
      "desc1": "Choisissez entre un petit groupe, une rencontre préparée et un événement public selon votre aisance avec les couleurs, l'eau et la foule. Le Rajasthan permet d'associer la fête à Jaipur, aux villages et aux ateliers ; Mathura et Vrindavan conviennent surtout à un voyage centré sur les traditions du Braj. Une invitation dans une maison se prépare avec l'accord de ses habitants : elle ne constitue pas un accès automatique.",
      "desc2": "Prévoyez une tenue que les pigments peuvent marquer, protégez votre téléphone et demandez avant de colorer ou de photographier quelqu'un. Gardez une possibilité de rester à l'écart. Le plus agréable est souvent d'observer les préparatifs, de comprendre le feu de la veille, puis de choisir une célébration accompagnée plutôt que de multiplier les lieux dans la même journée."
    },
    "sources": {
      "eyebrow": "POUR ALLER PLUS LOIN",
      "title": "Sources officielles et informations utiles.",
      "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
      "link1_label": "Incredible India · traditions de Holi",
      "link1_url": "#",
      "link2_label": "Rajasthan Tourism · fêtes et festivals",
      "link2_url": "#"
    }
  },
  "page_holi_regard": {
    "topLinkText": "Retrouver les inspirations de la saison",
    "topLinkUrl": "/inspirations#janvier",
    "eyebrow": "LE REGARD INDEORA",
    "title": "Choisir sa façon de célébrer.",
    "desc": "Dans une ville, en petit comité ou avec une rencontre préparée : la même fête peut se vivre de plusieurs façons. Nous discutons de votre aisance avec les couleurs, l’eau et l’affluence avant de choisir le cadre.",
    "asideEyebrow": "POUR BIEN LE VIVRE",
    "asideDesc": "Prévoir une tenue que les couleurs peuvent marquer, protéger le matériel photographique et conserver la possibilité de rester à l’écart. Le programme privilégie un accompagnement et des temps de pause.",
    "asideLinkText": "Imaginer mon voyage autour de cette fête",
    "asideLinkUrl": "/creer-mon-voyage?envie=holi"
  },
  "page_cerfs_volants_guide_intro": {
    "eyebrow": "COMPRENDRE AVANT DE PARTIR",
    "title": "Uttarayan : les repères essentiels",
    "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    "fact1_label": "PÉRIODE HABITUELLE",
    "fact1_value": "Janvier",
    "fact2_label": "OÙ VOYAGER",
    "fact2_value": "Gujarat",
    "fact3_label": "À PRÉVOIR",
    "fact3_value": "Dates à confirmer pour votre année"
  },
  "page_cerfs_volants_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Ahmedabad, le ciel en fête — voyage autour des festivals en Inde",
    "image": "/artisan-reference-opt-946.webp",
    "imageAlt": "Travail d’impression textile, illustration des couleurs et savoir-faire indiens",
    "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    "title": "Ahmedabad, le ciel en fête",
    "desc": "Les cerfs-volants transforment le ciel d’Ahmedabad autour d’Uttarayan. Le regard se porte vers les toits, les ateliers et les gestes de ceux qui préparent la fête."
  },
  "page_cerfs_volants_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_cerfs_volants_region": {
    "title": "Ahmedabad, le ciel en fête.",
    "image": "",
    "imageAlt": "Ahmedabad, le ciel en fête",
    "caption": "",
    "desc1": "Les cerfs-volants transforment le ciel d’Ahmedabad autour d’Uttarayan. Le regard se porte vers les toits, les ateliers et les gestes de ceux qui préparent la fête.",
    "desc2": "Les dates de l’année, les lieux de célébration et les disponibilités sont vérifiés avant de construire le parcours."
  },
  "page_cerfs_volants_articles": {
    "origines": {
      "eyebrow": "UTTARAYAN",
      "title": "Le nom, les origines et les récits.",
      "desc1": "Uttarayan renvoie au mouvement apparent du Soleil vers le nord dans la tradition du calendrier indien. Au Gujarat, la fête est liée à Makar Sankranti, le passage du Soleil dans le signe de Makara. Ce repère saisonnier accompagne le temps des récoltes et le retour de journées plus lumineuses. Il ne faut pas le confondre avec la date astronomique actuelle du solstice d'hiver.",
      "desc2": "La coutume des cerfs-volants transforme cette transition en une fête collective. L'International Kite Festival d'Ahmedabad, organisé depuis 1989, est un événement contemporain qui donne une dimension internationale à la tradition. Les jeux sur les toits, la fête familiale d'Uttarayan et le programme officiel du festival sont liés, mais ne constituent pas un seul et même événement."
    },
    "quand": {
      "eyebrow": "UTTARAYAN",
      "title": "Quand la fête a-t-elle lieu ?",
      "desc": "Uttarayan se célèbre habituellement autour du 14 janvier ; les festivités peuvent se prolonger le lendemain. Contrairement aux fêtes de pleine lune, ce repère solaire varie peu dans le calendrier civil. Le festival international dispose toutefois de dates et de sites propres, annoncés chaque année par Gujarat Tourism. Vérifiez cette programmation avant d'organiser un déplacement."
    },
    "traditions": {
      "eyebrow": "UTTARAYAN",
      "title": "Ce que l'on peut voir et comprendre.",
      "image": "/festival-uttarayan-960.webp",
      "imageAlt": "Cerfs-volants au festival international de 2012, sur les rives de la Sabarmati à Ahmedabad.",
      "captionText": "Cerfs-volants au festival international de 2012, sur les rives de la Sabarmati à Ahmedabad.",
      "authorName": "wedstories.studio",
      "authorLink": "#",
      "licenseName": "CC BY-SA 2.0",
      "licenseLink": "#",
      "captionNote": "WebP, sans recadrage.",
      "desc": "On peut découvrir des ateliers de fabrication, des marchés de papier et de bobines, puis des cerfs-volants traditionnels ou de grandes créations internationales. Sur les toits, des groupes cherchent à maintenir leurs cerfs-volants en vol et, dans certains jeux, à couper le fil adverse. Le festival officiel présente aussi des démonstrations et des stands. La visite d'une terrasse privée exige une invitation et un accès sûr."
    },
    "importance": {
      "eyebrow": "UTTARAYAN",
      "title": "Pourquoi cette fête compte.",
      "desc": "La fête donne à voir la relation entre espace urbain, artisanat et vie familiale. Les toits deviennent des lieux de rencontre ; la préparation est parfois aussi intéressante que le jour principal. Comprendre comment le papier est équilibré, comment le vent est lu et comment un geste s'apprend rend l'expérience plus riche qu'une simple photographie du ciel."
    },
    "saveurs": {
      "eyebrow": "UTTARAYAN",
      "title": "Les saveurs et les moments de partage.",
      "desc": "L'undhiyu, mélange de légumes de saison, et les jalebis sont souvent associés à Uttarayan au Gujarat. Une pause gourmande aide à découvrir les habitudes hivernales de la région. Les repas sur les terrasses appartiennent à la vie des familles : on peut les partager si l'on est invité, sans traiter une maison comme une attraction publique."
    },
    "deroulement": {
      "eyebrow": "UTTARAYAN",
      "title": "Du calendrier solaire au ciel des villes",
      "sub1_title": "Uttarayan et Makar Sankranti",
      "sub1_desc": "Uttarayan renvoie au mouvement du soleil vers le nord dans la tradition indienne. La célébration gujaratie est liée à Makar Sankranti, repère du calendrier solaire autour du 14 janvier. Elle appartient à une famille de fêtes saisonnières : ailleurs, Pongal ou d'autres célébrations des récoltes ont des rites et des cuisines différents. Le même moment de l'année n'implique donc pas une fête identique dans tous les États.",
      "sub2_title": "Une fête populaire et un événement organisé",
      "sub2_desc": "Les cerfs-volants des habitants et l'International Kite Festival constituent deux expériences distinctes. Les premiers animent les terrasses et les quartiers ; le second réunit des créations et des participants dans un cadre programmé. Le calendrier officiel peut couvrir plusieurs jours et plusieurs lieux. Vérifiez le programme de l'édition choisie plutôt que de supposer que tout se déroule le 14 janvier.",
      "sub3_title": "Avant le décollage",
      "sub3_desc": "Le voyage peut commencer par les marchés de cerfs-volants : couleurs du papier, baguettes légères, bobines et choix des modèles. S'arrêter devant un atelier donne du sens aux formes vues ensuite dans le ciel. Il ne s'agit pas seulement d'un objet décoratif : son équilibre et sa légèreté déterminent sa façon de voler. Demandez avant de photographier un artisan ou d'entrer dans son espace de travail."
    },
    "lieux": {
      "eyebrow": "UTTARAYAN",
      "title": "Comment vivre la journée à Ahmedabad",
      "sub1_title": "Choisir son point de vue",
      "sub1_desc": "Un espace officiel permet de regarder les grands modèles sans monter sur un toit. Une terrasse privée donne un aperçu plus intime, mais nécessite une invitation, un accès sûr et des rebords protégés. Elle ne doit jamais être considérée comme ouverte au public. Avec des enfants ou une mobilité réduite, privilégiez un lieu accessible et vérifiez la possibilité de s'asseoir et de sortir facilement.",
      "sub2_title": "Garder du temps pour la vieille ville",
      "sub2_desc": "Associer la fête à une promenade dans les quartiers anciens aide à comprendre Ahmedabad au-delà de l'événement. Les maisons, les ruelles et les activités quotidiennes restent le cadre réel de la célébration. Préparez une balade courte avec un guide local, puis une pause à l'écart du bruit. La lumière, le vent et l'affluence influencent ce que l'on peut observer."
    },
    "reperes": {
      "eyebrow": "UTTARAYAN",
      "title": "Saveurs et gestes à connaître",
      "sub1_title": "Un repas d'hiver",
      "sub1_desc": "L'undhiyu, préparation gujaratie de légumes d'hiver, et les jalebi figurent parmi les saveurs associées à cette période. Les douceurs au sésame et au jaggery rappellent également les fêtes de janvier. Plutôt que de chercher un menu prétendument unique, demandez à votre hôte ce qu'il prépare habituellement et pourquoi : les habitudes familiales font partie de l'intérêt de la visite.",
      "sub2_title": "Peut-on essayer de faire voler un cerf-volant ?",
      "sub2_desc": "Oui, dans un espace adapté et avec du matériel sûr. Évitez les fils métalliques ou coupants : ils peuvent blesser les personnes et les oiseaux. Ne courez pas après un cerf-volant tombé dans la circulation et ne vous approchez pas du bord d'un toit pour récupérer un fil. Le plaisir de participer ne dépend pas d'une compétition ; apprendre un geste avec un habitant suffit souvent."
    },
    "visite": {
      "eyebrow": "UTTARAYAN",
      "title": "Vivre la fête à votre rythme.",
      "desc1": "À Ahmedabad, combinez une visite de marché ou d'atelier avec un temps d'observation au site officiel. Réservez une autre demi-journée pour la vieille ville, afin de ne pas réduire votre séjour à l'événement. Un cadre public aménagé convient mieux qu'un toit non protégé pour les enfants ou les personnes peu à l&apos;aise avec la hauteur.",
      "desc2": "Évitez les fils métalliques et les fils synthétiques abrasifs, dangereux pour les personnes et les oiseaux. Ne ramassez pas un fil près d'une route ou d'un câble électrique. L'accès à une zone de vol ou à une terrasse n'est pas garanti par la présence au festival : choisissez un point de vue autorisé, demandez avant de photographier les familles et conservez du temps pour les déplacements."
    },
    "sources": {
      "eyebrow": "POUR ALLER PLUS LOIN",
      "title": "Sources officielles et informations utiles.",
      "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
      "link1_label": "Gujarat Tourism · International Kite Festival",
      "link1_url": "#",
      "link2_label": "Site officiel · programme du festival",
      "link2_url": "#"
    },
    "split": {
      "title": "Un voyage, pas seulement un événement.",
      "desc1": "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
      "desc2": "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
    },
    "context": {
      "eyebrow": "LE REGARD INDEORA",
      "title": "Regarder aussi les coulisses.",
      "desc": "Les ateliers et les marchés racontent autant la fête que le ciel d’Ahmedabad. Une promenade dans les quartiers anciens permet de comprendre cette préparation.",
      "aside_eyebrow": "POUR BIEN LE VIVRE",
      "aside_desc": "Une découverte depuis une terrasse ou une rencontre dans un atelier se confirme avec les personnes concernées. Nous ne présentons pas les espaces privés comme des accès acquis.",
      "aside_link_text": "Imaginer mon voyage autour de cette fête",
      "aside_link_url": "/creer-mon-voyage?envie=cerfs-volants"
    }
  },
  "page_desert_festival_articles": {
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
  },
  "page_baisakhi_articles": {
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
  },
  "page_buddha_purnima_articles": {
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
  },
  "page_yoga_day_articles": {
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
  },
  "page_onam_articles": {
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
  },
  "page_durga_puja_articles": {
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
  },
  "page_diwali_articles": {
    "origines": {
      "eyebrow": "DIWALI / DEEPAVALI",
      "title": "Le nom, les origines et les récits.",
      "desc1": "Deepavali vient du sanskrit et désigne une « rangée de lampes ». Le mot Diwali en est la forme la plus courante dans le nord de l'Inde. La fête est connue comme celle des lumières, mais son calendrier, ses récits et ses formes rituelles changent d'un État à l'autre. Le nom renvoie donc à une diversité de pratiques, et pas à une fête uniforme.",
      "desc2": "Dans une grande partie du Nord, Diwali est associée au retour du roi Rama à Ayodhya après quatorze années d'exil et sa victoire sur Ravana. Les habitants auraient illuminé la ville de petites lampes à huile pour guider ses pas. D'autres traditions mettent au premier plan la déesse Lakshmi, la victoire de Krishna sur le démon Narakasura ou des événements majeurs du jaïnisme et du sikhisme."
    },
    "quand": {
      "eyebrow": "DIWALI / DEEPAVALI",
      "title": "Quand la fête a-t-elle lieu ?",
      "desc": "La date change chaque année selon les calendriers lunaires indiens ; elle tombe généralement entre la mi-octobre et la mi-novembre. Les célébrations s'étendent sur plusieurs jours, dont Dhanteras, Naraka Chaturdashi, la soirée principale de Diwali, Govardhan Puja et Bhai Dooj. Chaque journée possède ses propres coutumes, et toutes les familles ne les suivent pas de la même manière."
    },
    "traditions": {
      "eyebrow": "DIWALI / DEEPAVALI",
      "title": "Ce que l'on peut voir et comprendre.",
      "image": "/festival-diwali-960.webp",
      "imageAlt": "Lampes diya allumées pour Diwali.",
      "captionText": "Lampes diya allumées pour Diwali.",
      "authorName": "PilotChicago",
      "authorLink": "#",
      "licenseName": "CC BY-SA 4.0",
      "licenseLink": "#",
      "captionNote": "WebP, sans recadrage.",
      "desc": "Les diyas, lampes en terre cuite, les rangolis et les décorations accompagnent les préparatifs. Les marchés s'animent et des familles rendent hommage à Lakshmi. Les rues illuminées sont visibles publiquement ; une cérémonie dans une maison exige une invitation. Les feux d'artifice dépendent des usages et des règles locales : ils ne doivent pas être promis comme une prestation systématique."
    },
    "importance": {
      "eyebrow": "DIWALI / DEEPAVALI",
      "title": "Pourquoi cette fête compte.",
      "desc": "La fête relie l'espoir de prospérité à la gratitude et aux retrouvailles. Observer un potier préparer des lampes ou expliquer un rangoli permet de découvrir le travail derrière la lumière. Une fête intime peut être aussi forte qu'une grande illumination. Le voyage gagne à respecter le temps des familles, qui reçoivent leurs proches avant de recevoir des visiteurs."
    },
    "saveurs": {
      "eyebrow": "DIWALI / DEEPAVALI",
      "title": "Les saveurs et les moments de partage.",
      "desc": "Les mithais, douceurs offertes et échangées, occupent une place importante. Les recettes dépendent de la région et de la maison. Une dégustation choisie peut présenter quelques textures et ingrédients sans chercher à tout goûter. Signalez les allergies aux fruits à coque et aux produits laitiers ; un cadeau gourmand se choisit aussi selon les habitudes de la famille qui le reçoit."
    },
    "deroulement": {
      "eyebrow": "DIWALI / DEEPAVALI",
      "title": "Une lumière, plusieurs récits",
      "sub1_title": "Le sens de Deepavali",
      "sub1_desc": "Deepavali évoque une rangée de lampes. Les diyas, petites lampes souvent en terre cuite, donnent à la fête son image la plus connue. La lumière n'est pas seulement une décoration : elle accompagne des gestes religieux et familiaux. Le nettoyage des maisons, les achats et les préparatifs comptent également. Pour comprendre la fête, il est utile de voir ce qui précède la soirée illuminée.",
      "sub2_title": "Rama, Lakshmi et d'autres traditions",
      "sub2_desc": "Dans une tradition importante du Nord, Diwali rappelle le retour de Rama à Ayodhya après son exil et la victoire sur Ravana. La vénération de Lakshmi, associée à la prospérité, tient aussi une place majeure. D'autres régions mettent en avant d'autres récits. Les traditions jaïnes et sikhes donnent à cette période des significations propres ; il serait inexact de raconter une seule histoire valable pour tous.",
      "sub3_title": "Une saison de fête, pas seulement une nuit",
      "sub3_desc": "Dhanteras, Naraka Chaturdashi, la soirée principale, Govardhan Puja et Bhai Dooj font partie de séquences suivies dans plusieurs régions. Leurs dates, leur ordre vécu et leur importance peuvent varier. La journée principale ne résume donc pas l'ensemble. Vérifiez le calendrier de votre lieu de séjour et les manifestations auxquelles il est possible d'assister, sans annoncer tous les rites dans un seul programme."
    },
    "lieux": {
      "eyebrow": "DIWALI / DEEPAVALI",
      "title": "Ce que l'on découvre dans la vie locale",
      "sub1_title": "Marchés et artisans",
      "sub1_desc": "Les marchés de lampes, les tissus et les étals de douceurs montrent une autre face de la fête. Une rencontre avec un potier permet de comprendre l'objet avant de le voir allumé. Les rangoli, dessins réalisés au sol selon les usages locaux, accueillent et embellissent les entrées. Observez sans marcher dessus ; demandez l'accord avant d'entrer dans une maison pour photographier les préparatifs.",
      "sub2_title": "La soirée dans une famille",
      "sub2_desc": "Une invitation préparée peut permettre de partager un repas et de recevoir une explication des gestes, si les hôtes le souhaitent. Il n'est pas nécessaire de participer à un rite pour être accueilli. Demandez ce qui convient pour la tenue et les petits présents ; les coutumes de table et les attentes varient. La rencontre doit laisser les hôtes vivre leur fête, sans imposer une succession de photographies."
    },
    "reperes": {
      "eyebrow": "DIWALI / DEEPAVALI",
      "title": "Choisir une expérience confortable",
      "sub1_title": "Jaipur, une ville ou un village",
      "sub1_desc": "Des rues commerçantes illuminées offrent un cadre différent d'une soirée dans un quartier résidentiel. La meilleure option dépend de votre intérêt : lumière urbaine, artisanat, partage familial ou recueillement. N'annoncez pas un accès à une cérémonie privée sans invitation confirmée. Une sortie courte au bon moment peut être complétée par une journée plus calme et des visites de la ville.",
      "sub2_title": "Bruit, fumée et déplacements",
      "sub2_desc": "Les pétards et la qualité de l'air peuvent gêner certaines personnes, et les règles locales évoluent. Prévoyez une possibilité de rentrer facilement et une soirée calme si vous êtes sensible au bruit ou à la fumée. Gardez de l'espace entre vous et les lampes, et ne laissez pas un enfant manipuler un feu. Les transports, commerces et monuments peuvent adopter des horaires particuliers pendant la fête."
    },
    "visite": {
      "eyebrow": "DIWALI / DEEPAVALI",
      "title": "Vivre la fête à votre rythme.",
      "desc1": "À Jaipur, les marchés éclairés peuvent accompagner un séjour au Rajasthan ; Ayodhya ou Amritsar proposent d'autres lectures de la période. Choisissez un lieu et vérifiez les dates des manifestations officielles. Pour une expérience dans une maison, préparez l'invitation, les attentes et la durée avec vos hôtes. Une visite d'illuminations ne donne pas automatiquement accès à une puja familiale.",
      "desc2": "Réservez les hébergements et transports à l'avance, en conservant de la souplesse pour les commerces fermés et les horaires modifiés. Préférez une promenade accompagnée à une soirée trop chargée. Bruit, fumée et affluence peuvent varier : choisissez votre cadre selon votre confort. Une soirée calme autour des lampes reste une façon complète de découvrir la fête."
    },
    "sources": {
      "eyebrow": "POUR ALLER PLUS LOIN",
      "title": "Sources officielles et informations utiles.",
      "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
      "link1_label": "Incredible India · traditions de Diwali",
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
      "desc": "Les diyas et les réunions familiales donnent à Diwali sa tonalité chaleureuse. Nous préparons les étapes pour vous laisser profiter des atmosphères sans subir les affluences.",
      "aside_eyebrow": "POUR BIEN LE VIVRE",
      "aside_desc": "Les invitations dans les maisons et les visites d’ateliers sont confirmées avec nos correspondants. Nous ne promettons pas d’accès sans accord préalable.",
      "aside_link_text": "Imaginer mon voyage autour de cette fête",
      "aside_link_url": "/creer-mon-voyage?envie=diwali"
    }
  },
  "page_pushkar_articles": {
    "origines": {
      "eyebrow": "LA FOIRE DE PUSHKAR",
      "title": "Le nom, les origines et les récits.",
      "desc1": "Pushkar est traditionnellement associé au lotus. Selon une légende hindoue, Brahma laisse tomber une fleur dont la chute donne naissance au lac sacré. Cette histoire explique le lien entre la ville, son nom et le pèlerinage. Le temple de Brahma est l'un de ses repères majeurs ; le récit doit être présenté comme une tradition religieuse, et non comme une origine géologique du lac.",
      "desc2": "La foire, ou mela, associe le commerce des animaux et un rassemblement religieux autour de Kartik Purnima, la pleine lune de Kartik. Les échanges de bétail répondent à une vie économique rurale ; les pèlerins viennent pour le lac et les lieux de culte. Les manifestations culturelles organisées ajoutent une troisième dimension. Ces temps se croisent, mais leur rythme n'est pas identique."
    },
    "quand": {
      "eyebrow": "LA FOIRE DE PUSHKAR",
      "title": "Quand la fête a-t-elle lieu ?",
      "desc": "La période tombe généralement en octobre ou novembre. Le commerce des animaux peut être actif avant le sommet du pèlerinage ; les spectacles suivent un programme distinct. Si vous souhaitez voir les animaux, il faut choisir vos dates pour cela, et pas seulement arriver le jour de la pleine lune. Vérifiez le calendrier officiel de la foire pour votre année."
    },
    "traditions": {
      "eyebrow": "LA FOIRE DE PUSHKAR",
      "title": "Ce que l'on peut voir et comprendre.",
      "image": "/festival-pushkar-960.webp",
      "imageAlt": "Dromadaire paré pour la foire de Pushkar",
      "captionText": "Dromadaire paré pour la foire de Pushkar, au Rajasthan.",
      "authorName": "anurag agnihotri",
      "authorLink": "#",
      "licenseName": "CC BY 2.0",
      "licenseLink": "#",
      "captionNote": "WebP, sans recadrage.",
      "desc": "Selon les jours, on découvre des négociations, des animaux ornés, des marchés, des musiques et des concours annoncés au programme. Autour du lac, les ghats accueillent les pratiques religieuses et les pèlerins. La foire n'est pas une représentation permanente : certains terrains changent rapidement d'activité. Un guide aide à distinguer les lieux de commerce, les scènes culturelles et les espaces de recueillement."
    },
    "importance": {
      "eyebrow": "LA FOIRE DE PUSHKAR",
      "title": "Pourquoi cette fête compte.",
      "desc": "Pushkar montre comment une petite ville relie un pèlerinage, des échanges ruraux et l'accueil de visiteurs. Son intérêt est dans ces voisinages, pas seulement dans le nombre de dromadaires. Comprendre un marché ou écouter l'explication d'un ghat rend le parcours plus précis. Les pèlerins et les vendeurs ont leur propre raison d'être là ; ils ne sont pas des figurants."
    },
    "saveurs": {
      "eyebrow": "LA FOIRE DE PUSHKAR",
      "title": "Les saveurs et les moments de partage.",
      "desc": "La découverte culinaire se fait dans le respect du caractère sacré de la ville et de ses usages végétariens. Aucun menu unique ne définit la foire. Choisissez une adresse calme pour goûter des préparations locales et demandez la composition des plats. Une pause hors des terrains de rassemblement permet aussi de retrouver un peu de fraîcheur et de repos."
    },
    "deroulement": {
      "eyebrow": "LA FOIRE DE PUSHKAR",
      "title": "Le lac sacré et la rencontre des éleveurs",
      "sub1_title": "Le récit de Brahma",
      "sub1_desc": "Une tradition religieuse associe la naissance du lac à un lotus lié à Brahma. Le nom de Pushkar est souvent rapproché de ce motif. Ce récit appartient à la géographie sacrée du lieu ; il ne remplace pas une histoire documentée de la ville. Le temple de Brahma et les ghats donnent au pèlerinage une place centrale, même lorsque la foire attire l'attention des visiteurs.",
      "sub2_title": "Kartik Purnima et le pèlerinage",
      "sub2_desc": "La pleine lune de Kartik est un moment important du rassemblement. Les fidèles viennent pour les pratiques religieuses autour du lac, tandis que d'autres activités se déroulent sur les espaces de foire. Le calendrier du commerce animal et celui des manifestations publiques ne se superposent pas toujours. Arriver au dernier jour peut permettre de voir le pèlerinage sans retrouver la même activité des éleveurs.",
      "sub3_title": "Une économie rurale derrière la fête",
      "sub3_desc": "Le rassemblement des éleveurs permet d'approcher la place du bétail, des déplacements et des échanges dans la vie régionale. Les conditions du commerce et le nombre d'animaux évoluent d'une édition à l'autre. Évitez les promesses fondées sur des photographies anciennes. Le programme touristique offre une lecture différente de celle des personnes venues travailler : garder cette distinction rend la visite plus juste."
    },
    "lieux": {
      "eyebrow": "LA FOIRE DE PUSHKAR",
      "title": "Deux espaces, deux façons de regarder",
      "sub1_title": "Autour du lac",
      "sub1_desc": "Les ghats sont des lieux de pratique, pas des gradins pour une photographie panoramique. Respectez les règles concernant les chaussures, les prises de vue et les cérémonies. Un guide peut expliquer les gestes à distance sans vous entraîner dans un rite non souhaité. Demandez clairement ce qui est proposé et ce qui est payant avant d'accepter un service religieux.",
      "sub2_title": "Sur le terrain de foire",
      "sub2_desc": "Les animations, spectacles et concours éventuels suivent le programme officiel. Choisissez les moments qui vous intéressent et gardez un point de rendez-vous facile à retrouver. La poussière, les sols irréguliers et le soleil peuvent fatiguer ; un parcours court et une pause valent mieux qu'une présence continue. Photographiez les personnes avec leur accord et évitez de gêner les échanges commerciaux."
    },
    "reperes": {
      "eyebrow": "LA FOIRE DE PUSHKAR",
      "title": "Passer plusieurs jours à Pushkar",
      "sub1_title": "La ville en dehors du grand rassemblement",
      "sub1_desc": "Une promenade dans les rues, les boutiques et les environs montre une ville qui existe toute l'année. Les cafés et les hébergements n'offrent pas tous la même atmosphère ; choisissez selon votre besoin de calme. Une excursion vers Ajmer peut compléter la compréhension de la région, mais elle ne doit pas supprimer le temps nécessaire à la foire et au lac.",
      "sub2_title": "Quelle période et quelles saveurs ?",
      "sub2_desc": "Pour les animaux, le pèlerinage ou les concerts, les jours les plus adaptés peuvent être différents : partez de votre centre d'intérêt puis vérifiez l'édition. La cuisine de Pushkar est largement végétarienne et les règles locales doivent être respectées. Goûtez dans un établissement soigneusement choisi, gardez de l'eau à disposition et prévoyez une couche pour les matinées fraîches de l'automne. Réservez l'hébergement assez tôt pour choisir sa situation."
    },
    "visite": {
      "eyebrow": "LA FOIRE DE PUSHKAR",
      "title": "Vivre la fête à votre rythme.",
      "desc1": "Consacrez un temps aux terrains de la foire et un autre à la ville, plutôt que de passer sans transition d'un marché d'animaux à un rite au bord du lac. Pushkar peut s'inscrire entre Jaipur et d'autres étapes du Rajasthan. Les hébergements se remplissent pendant la foire : le confort et la distance à pied deviennent des critères aussi importants que la vue.",
      "desc2": "Demandez avant les portraits, gardez vos distances avec les animaux et suivez les règles de photographie et de chaussures sur les ghats. Ne photographiez pas les bains rituels sans autorisation. Toute cérémonie ou offrande payante doit être expliquée et acceptée clairement à l'avance. Prévoir une visite accompagnée et des pauses aide à apprécier l'ambiance sans rester toute la journée dans la foule."
    },
    "sources": {
      "eyebrow": "POUR ALLER PLUS LOIN",
      "title": "Sources officielles et informations utiles.",
      "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
      "source1_text": "Rajasthan Tourism · la foire de Pushkar",
      "source1_url": "https://www.tourism.rajasthan.gov.in/",
      "source2_text": "Rajasthan Tourism · histoire et lieux de Pushkar",
      "source2_url": "https://www.tourism.rajasthan.gov.in/"
    },
    "split": {
      "title": "Un voyage, pas seulement un événement.",
      "desc1": "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
      "desc2": "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
    },
    "context": {
      "eyebrow": "LE REGARD INDEORA",
      "title": "Le rassemblement et le pèlerinage.",
      "desc": "Pushkar associe une foire à des temps religieux et à la vie d’une petite ville. Les différents événements demandent de choisir les dates avec précision.",
      "aside_eyebrow": "POUR BIEN LE VIVRE",
      "aside_desc": "Le calendrier officiel et l’affluence influencent le séjour. Nous anticipons les hébergements et conservons un rythme adapté autour des visites.",
      "linkText": "Imaginer mon voyage autour de cette fête",
      "linkUrl": "/creer-mon-voyage?envie=pushkar"
    }
  },
  "page_conseils_pratiques_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Guide pratique",
    "breadcrumbText": "Conseils pratiques pour votre voyage en Inde",
    "image": "/detail-rhythm.jpg",
    "imageAlt": "Les bons repères. L’esprit libre.",
    "eyebrow": "GUIDE PRATIQUE · VOYAGER EN INDE",
    "title": "Les bons repères.\nL’esprit libre.",
    "desc": "Visa, argent, communications et habitudes locales : des réponses concrètes pour préparer votre voyage, sans en perdre le plaisir."
  },
  "page_conseils_pratiques_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_conseils_pratiques_nav": [
    {
      "label": "Avant de partir",
      "url": "#documents"
    },
    {
      "label": "Les premiers pas",
      "url": "#arrivee"
    },
    {
      "label": "Au quotidien",
      "url": "#argent"
    },
    {
      "label": "Rester en lien",
      "url": "#communications"
    },
    {
      "label": "À la rencontre des saveurs",
      "url": "#table"
    },
    {
      "label": "Les gestes qui ouvrent les portes",
      "url": "#culture"
    },
    {
      "label": "Bagages & confort",
      "url": "#chapitre-7"
    },
    {
      "label": "Rythme & distances",
      "url": "#chapitre-8"
    },
    {
      "label": "Avant & pendant le séjour",
      "url": "#chapitre-9"
    }
  ],
  "page_conseils_pratiques_chapters": [
    {
      "id": "documents",
      "number": "01",
      "eyebrow": "Avant de partir",
      "title": "Visa, passeport & documents",
      "items": [
        {
          "question": "Vos formalités",
          "answer": "Consultez le portail officiel indianvisaonline.gov.in pour les conditions de visa correspondant à votre nationalité, votre passeport et la durée envisagée. L’obtention du visa et la validité des documents relèvent du voyageur."
        },
        {
          "question": "Le dossier à garder avec vous",
          "answer": "Conservez les coordonnées de notre équipe, le programme confirmé, vos réservations et les informations de votre assurance. Une copie accessible de vos documents peut faciliter les démarches en cas de besoin."
        },
        {
          "question": "Votre assurance",
          "answer": "Vérifiez ce que couvre votre contrat : assistance, hospitalisation, rapatriement et activités prévues. Les questions de santé et les besoins personnels se préparent avec des professionnels qualifiés."
        }
      ]
    },
    {
      "id": "arrivee",
      "number": "02",
      "eyebrow": "Les premiers pas",
      "title": "Retrouver votre chauffeur",
      "items": [
        {
          "question": "Le transfert confirmé",
          "answer": "Votre document de voyage précise l’arrivée, le transfert prévu et les coordonnées utiles. Communiquez-nous les informations du vol pour que l’organisation corresponde à votre arrivée."
        },
        {
          "question": "Un changement de vol",
          "answer": "Prévenez l’équipe dès que possible en cas de modification ou de retard. Les ajustements sont organisés selon la situation et les prestations réservées."
        },
        {
          "question": "La première journée",
          "answer": "Nous préférons une arrivée qui laisse le temps de s’installer. Les visites se répartissent selon l’horaire du vol, votre fatigue et le trajet jusqu’à l’hébergement."
        }
      ]
    },
    {
      "id": "argent",
      "number": "03",
      "eyebrow": "Au quotidien",
      "title": "Argent & budget",
      "items": [
        {
          "question": "Les dépenses sur place",
          "answer": "La monnaie est la roupie indienne. Votre devis distingue les prestations incluses des dépenses personnelles, des repas non compris et des activités facultatives."
        },
        {
          "question": "Espèces et cartes",
          "answer": "Prévoyez plusieurs moyens de paiement et vérifiez avec votre banque les frais et les conditions d’utilisation à l’étranger. Les petites dépenses peuvent demander des espèces."
        },
        {
          "question": "Pourboires",
          "answer": "Ils sont laissés à votre appréciation. Nous pouvons vous donner des repères selon les prestations du séjour et le nombre de voyageurs ; ils ne remplacent pas un paiement prévu au programme."
        }
      ]
    },
    {
      "id": "communications",
      "number": "04",
      "eyebrow": "Rester en lien",
      "title": "SIM, eSIM & communications",
      "items": [
        {
          "question": "Avant le départ",
          "answer": "Vérifiez que votre téléphone est compatible avec la solution envisagée et regardez les conditions de votre opérateur pour l’Inde. Une eSIM dépend du téléphone et du fournisseur."
        },
        {
          "question": "Pendant le voyage",
          "answer": "La qualité du réseau varie selon les régions et les hébergements. En montagne ou dans certaines zones rurales, il faut prévoir des périodes avec une connexion limitée."
        },
        {
          "question": "Nos échanges",
          "answer": "Conservez nos coordonnées et celles des transferts confirmés. Nous discutons avec vous du moyen de communication le plus pratique pour votre séjour."
        }
      ]
    },
    {
      "id": "table",
      "number": "05",
      "eyebrow": "À la rencontre des saveurs",
      "title": "Boire & manger",
      "items": [
        {
          "question": "Vos préférences",
          "answer": "Indiquez-nous les allergies, restrictions et habitudes alimentaires au moment de la préparation. Nous transmettons ces informations et vérifions les possibilités auprès des prestataires."
        },
        {
          "question": "La découverte culinaire",
          "answer": "Le niveau d’épices et les traditions changent selon les régions. Nous pouvons associer un repas, un marché ou une activité culinaire au programme, lorsqu’ils sont confirmés."
        },
        {
          "question": "Préparer les questions de santé",
          "answer": "Pour les recommandations liées à votre situation, à l’eau, à l’alimentation ou aux médicaments, consultez un professionnel de santé avant le départ. Le voyage ne remplace pas un avis personnalisé."
        }
      ]
    },
    {
      "id": "culture",
      "number": "06",
      "eyebrow": "Les gestes qui ouvrent les portes",
      "title": "Langue & culture",
      "items": [
        {
          "question": "Quelques mots",
          "answer": "Namaste peut ouvrir une conversation ; dhanyavaad signifie merci en hindi. Les langues varient selon les régions : l’attention et le sourire comptent autant que les mots."
        },
        {
          "question": "Les lieux de pratique",
          "answer": "Une tenue adaptée, les consignes concernant les chaussures et les conditions de photographie se vérifient sur place. Votre accompagnateur vous aide à comprendre les usages."
        },
        {
          "question": "La photographie",
          "answer": "Demandez l’accord des personnes avant de les photographier. Certaines scènes et certains lieux demandent de rester en retrait ; nous privilégions un regard respectueux."
        }
      ]
    },
    {
      "id": "chapitre-7",
      "number": "07",
      "eyebrow": "PRÉPARER EN TOUTE SÉRÉNITÉ",
      "title": "Bagages & confort",
      "items": [
        {
          "question": "Préparer une valise adaptée",
          "answer": "Privilégiez des vêtements légers, une couche pour les matinées fraîches et une tenue couvrante pour les lieux de culte. La montagne demande une préparation différente : nous précisons les besoins selon le parcours."
        },
        {
          "question": "Anticiper les trajets",
          "answer": "Gardez les documents, les médicaments habituels et les objets essentiels avec vous. Pour les vols intérieurs, vérifiez la franchise du billet retenu avant de préparer vos bagages."
        }
      ]
    },
    {
      "id": "chapitre-8",
      "number": "08",
      "eyebrow": "PRÉPARER EN TOUTE SÉRÉNITÉ",
      "title": "Rythme, distances & journées libres",
      "items": [
        {
          "question": "Moins d’étapes, plus de présence",
          "answer": "Les kilomètres ne racontent pas tout : circulation, pauses et accès aux sites influencent les journées. Nous cherchons un équilibre entre routes, visites et temps libre."
        },
        {
          "question": "Adapter le séjour à chacun",
          "answer": "Signalez dès la préparation les besoins de mobilité, les habitudes de sommeil ou les contraintes alimentaires. Nous discutons ensemble des adaptations possibles avant de confirmer les prestations."
        }
      ]
    },
    {
      "id": "chapitre-9",
      "number": "09",
      "eyebrow": "PRÉPARER EN TOUTE SÉRÉNITÉ",
      "title": "Avant le départ & pendant le séjour",
      "items": [
        {
          "question": "Relire votre proposition",
          "answer": "Vérifiez les dates, les étapes, les noms, les prestations incluses et les rendez-vous d’arrivée. Conservez les confirmations et les coordonnées utiles hors ligne."
        },
        {
          "question": "Poser les dernières questions",
          "answer": "Un horaire, un transfert ou une visite vous semble peu clair ? Écrivez à l’équipe avant le départ. Pendant le séjour, utilisez les coordonnées communiquées dans votre dossier de voyage."
        }
      ]
    }
  ],
  "page_conseils_pratiques_next": {
    "eyebrow": "LES SOURCES ET LA SUITE",
    "title": "Les bonnes informations, ",
    "title_em": "au bon moment.",
    "links": [
      {
        "label": "Le portail officiel e-Visa indien",
        "url": "https://indianvisaonline.gov.in/evisa/",
        "external": true
      },
      {
        "label": "Choisir votre période",
        "url": "/quand-partir-inde",
        "external": false
      },
      {
        "label": "Un premier voyage en Inde",
        "url": "/premier-voyage-inde",
        "external": false
      },
      {
        "label": "Les questions fréquentes",
        "url": "/faq",
        "external": false
      },
      {
        "label": "Parler de votre projet",
        "url": "/creer-mon-voyage",
        "external": false
      }
    ]
  },
  "page_conseils_pratiques_why": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title_start": "Pourquoi voyager ",
    "title_em": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "box1_title": "Experts locaux",
    "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
    "box2_title": "Voyages sur mesure",
    "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
    "box3_title": "Guides privés",
    "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
    "box4_title": "Assistance voyage 24h/24 et 7j/7",
    "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
  },
  "page_conseils_pratiques_theme_hero": {
    "section": {
      "backgroundColor": "#123f35",
      "borderRadius": "0px",
      "margin": "-102px 0 0",
      "width": "100%",
      "padding": "0px",
      "border": "0px",
      "height": "580px"
    },
    "image": {
      "width": "100%",
      "margin": "0px",
      "height": "100%",
      "padding": "0px",
      "objectFit": "cover",
      "objectPosition": "center"
    },
    "content": {
      "backgroundColor": "",
      "maxWidth": "840px",
      "margin": "0px",
      "padding": "0px",
      "width": ""
    },
    "eyebrow": {
      "color": "#f6d398",
      "fontFamily": "",
      "lineHeight": "1.6",
      "backgroundColor": "",
      "textAlign": "left",
      "margin": "0 0 20px",
      "fontSize": "12px",
      "textTransform": "uppercase",
      "padding": "0px",
      "fontWeight": "400",
      "letterSpacing": "2px"
    },
    "title": {
      "color": "#fff8e9",
      "backgroundColor": "",
      "fontSize": "68px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-1.5px",
      "lineHeight": "1.08",
      "margin": "0 0 24px",
      "padding": "0px"
    },
    "desc": {
      "color": "#fff8e9",
      "fontFamily": "'DM Sans', sans-serif",
      "lineHeight": "1.8",
      "backgroundColor": "",
      "fontSize": "18px",
      "textAlign": "left",
      "margin": "0px",
      "textTransform": "none",
      "padding": "0px",
      "fontWeight": "400",
      "letterSpacing": ""
    }
  },
  "page_conseils_pratiques_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "page_a_propos_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Votre agence locale en Inde",
    "image": "",
    "imageAlt": "Votre agence locale en Inde",
    "eyebrow": "LA MAISON INDEORA",
    "title": "Votre agence locale\nen Inde",
    "desc": "Découvrez l’équipe Indeora et notre façon de construire votre voyage en Inde, avec un accompagnement francophone."
  },
  "page_a_propos_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_a_propos_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "page_a_propos_nav": [
    {
      "label": "La région",
      "url": "#comprendre"
    },
    {
      "label": "Géographie",
      "url": "#geographie"
    },
    {
      "label": "Histoire",
      "url": "#histoire"
    },
    {
      "label": "Lieux à visiter",
      "url": "#lieux"
    },
    {
      "label": "Saveurs",
      "url": "#saveurs"
    },
    {
      "label": "Vie locale",
      "url": "#vie-locale"
    },
    {
      "label": "Préparer le voyage",
      "url": "#preparer"
    },
    {
      "label": "Idées de voyage",
      "url": "#idees-voyage"
    }
  ],
  "page_a_propos_vie_locale": {
    "team_eyebrow": "NOTRE ÉQUIPE · INDEORA VOYAGES",
    "team_title": "Une agence\nfranco-indienne.\nUne Inde à vivre.",
    "culture_title": "Deux cultures.\nUne même attention.",
    "culture_p1": "Nous vivons en Inde. Nous échangeons en français. Nous imaginons votre voyage avec vous.",
    "culture_p2": "Indeora Voyages est une agence locale basée au Rajasthan, dédiée aux voyageurs francophones. Notre travail consiste à faire le lien entre vos envies et les réalités du terrain : choisir les régions, accorder les étapes à votre rythme et préparer les détails qui vous permettent de profiter du voyage.",
    "culture_p3": "Découvrir l’Inde peut susciter autant d’enthousiasme que de questions. Comment se déplacer ? Quelles distances prévoir ? Avec qui visiter ? Où prendre le temps de s’arrêter ?",
    "culture_p4": "Nous vous accompagnons dans ces choix, en français, avec une connaissance vécue du pays. Notre regard franco-indien nous aide à expliquer les différences, à anticiper les besoins et à construire un dialogue simple, dès les premiers échanges.",
    "histoire_eyebrow": "NOTRE HISTOIRE",
    "histoire_title": "Depuis 2012,\nune histoire de rencontres.",
    "histoire_p1": "L’histoire d’Indeora est liée au parcours de Vishnu, qui travaille dans le tourisme depuis 2012. Des années de guidage, de voyages et de rencontres ont nourri une conviction : un itinéraire réussi ne se mesure pas seulement au nombre de lieux visités.",
    "histoire_p2": "Il se reconnaît aussi à une conversation, à une découverte inattendue et au sentiment d’avoir trouvé sa place, le temps d’un voyage.",
    "histoire_image": "/ladakh-opt-1600.webp",
    "histoire_image_alt": "Photographie au Ladakh",
    "travail_image": "/state-editorial-rajasthan-960.webp",
    "travail_image_alt": "Fort de Mehrangarh à Jodhpur",
    "travail_eyebrow": "NOTRE FAÇON DE TRAVAILLER",
    "travail_title": "Le sur-mesure\ncommence par l’écoute.",
    "travail_intro": "Avant de proposer des étapes, nous cherchons à comprendre votre façon de voyager.",
    "travail_p1": "Un premier séjour, un voyage en famille, une envie de nature ou de culture : chaque projet demande des choix différents. Nous ajustons les trajets, les hébergements, les visites et les moments libres autour de ce qui compte pour vous.",
    "travail_p2": "Nous vous expliquons aussi les contraintes. Vous pouvez ainsi choisir votre parcours avec des repères clairs.",
    "travail_link_text": "Imaginer votre voyage",
    "travail_link_url": "/creer-mon-voyage"
  },
  "page_a_propos_preparer": {
    "eyebrow": "LA CONFIANCE SE CONSTRUIT",
    "title": "Pourquoi nous confier votre voyage ?",
    "desc1": "Une équipe sur place, des échanges en français, un parcours qui vous ressemble et des interlocuteurs identifiés.",
    "box1_title": "Une équipe sur place.",
    "box1_desc": "Nous préparons votre séjour depuis l’Inde, en tenant compte des distances, des saisons et des conditions locales.",
    "box2_title": "Des échanges en français.",
    "box2_desc": "Vous pouvez exprimer vos attentes, poser vos questions et comprendre les choix proposés dans votre langue.",
    "box3_title": "Un parcours qui vous ressemble.",
    "box3_desc": "Nous construisons votre itinéraire autour de vos centres d’intérêt, de votre confort et du temps dont vous disposez.",
    "box4_title": "Des interlocuteurs identifiés.",
    "box4_desc": "Vous savez qui prépare votre voyage et qui contacter. Notre équipe vous accompagne avant le départ et pendant le séjour, avec une assistance disponible 24h/24 et 7j/7."
  },
  "page_cerfs_volants_theme_guide_intro": {
    "factsContainer": {
      "backgroundColor": "#303737",
      "margin": "0px",
      "padding": "25px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "display": "grid",
      "gridTemplateColumns": "repeat(3, minmax(0, 1fr))",
      "gap": "0px"
    },
    "fact1Item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "display": "flex",
      "flexDirection": "column",
      "alignItems": "flex-start"
    },
    "fact1Label": {
      "color": "#ddb77e",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "500",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1px",
      "lineHeight": "1.3",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "fact1Value": {
      "color": "#ffffff",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.4",
      "margin": "0px",
      "padding": "0px"
    },
    "fact2Item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "display": "flex",
      "flexDirection": "column",
      "alignItems": "flex-start"
    },
    "fact2Label": {
      "color": "#ddb77e",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "500",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1px",
      "lineHeight": "1.3",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "fact2Value": {
      "color": "#ffffff",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.4",
      "margin": "0px",
      "padding": "0px"
    },
    "fact3Item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "display": "flex",
      "flexDirection": "column",
      "alignItems": "flex-start"
    },
    "fact3Label": {
      "color": "#ddb77e",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "500",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1px",
      "lineHeight": "1.3",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "fact3Value": {
      "color": "#ffffff",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.4",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_cerfs_volants_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "center",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "page_cerfs_volants_nav": [
    {
      "label": "Origines",
      "url": "#origines"
    },
    {
      "label": "Quand",
      "url": "#quand"
    },
    {
      "label": "Traditions",
      "url": "#traditions"
    },
    {
      "label": "Importance",
      "url": "#importance"
    },
    {
      "label": "Saveurs",
      "url": "#saveurs"
    },
    {
      "label": "Le déroulement",
      "url": "#le-deroulement"
    },
    {
      "label": "Les lieux",
      "url": "#les-lieux"
    },
    {
      "label": "Repères pratiques",
      "url": "#reperes-pratiques"
    },
    {
      "label": "Votre visite",
      "url": "#votre-visite"
    },
    {
      "label": "Sources officielles",
      "url": "#sources-officielles"
    }
  ],
  "page_cerfs_volants_theme_nav": {},
  "page_cerfs_volants_theme_articles": {},
  "page_cerfs_volants_theme_cta": {},
  "page_cerfs_volants_theme_why": {},
  "page_desert_festival_theme_hero": {
    "section": {
      "backgroundColor": "",
      "margin": "-102px 0 0 0",
      "padding": "0px",
      "border": "",
      "borderRadius": "",
      "width": "100%",
      "height": "620px"
    },
    "image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover",
      "objectPosition": "center",
      "margin": "0px",
      "padding": "0px"
    },
    "breadcrumbs": {
      "color": "#f5f0e5",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "width": "",
      "maxWidth": "900px"
    },
    "eyebrow": {
      "color": "#ead2a3",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.8px",
      "lineHeight": "1.6",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "title": {
      "color": "#fff8e9",
      "backgroundColor": "",
      "fontSize": "68px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-1px",
      "lineHeight": "1.12",
      "margin": "0 0 24px",
      "padding": "0px"
    },
    "desc": {
      "color": "#f4f1e9",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_desert_festival_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "page_desert_festival_theme_guide_intro": {
    "factsContainer": {
      "backgroundColor": "#303737",
      "margin": "0px",
      "padding": "25px 7%",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "display": "grid",
      "gridTemplateColumns": "repeat(3, minmax(0, 1fr))",
      "gap": "0px"
    },
    "fact1Item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "display": "flex",
      "flexDirection": "column",
      "alignItems": "flex-start"
    },
    "fact1Label": {
      "color": "#ddb77e",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "500",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1px",
      "lineHeight": "1.3",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "fact1Value": {
      "color": "#ffffff",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.4",
      "margin": "0px",
      "padding": "0px"
    },
    "fact2Item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "display": "flex",
      "flexDirection": "column",
      "alignItems": "flex-start"
    },
    "fact2Label": {
      "color": "#ddb77e",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "500",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1px",
      "lineHeight": "1.3",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "fact2Value": {
      "color": "#ffffff",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.4",
      "margin": "0px",
      "padding": "0px"
    },
    "fact3Item": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "display": "flex",
      "flexDirection": "column",
      "alignItems": "flex-start"
    },
    "fact3Label": {
      "color": "#ddb77e",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "500",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1px",
      "lineHeight": "1.3",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "fact3Value": {
      "color": "#ffffff",
      "backgroundColor": "",
      "fontSize": "16px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.4",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "page_desert_festival_guide_intro": {
    "eyebrow": "COMPRENDRE AVANT DE PARTIR",
    "title": "Le festival du désert : les repères essentiels",
    "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    "fact1_label": "PÉRIODE HABITUELLE",
    "fact1_value": "Hiver",
    "fact2_label": "OÙ VOYAGER",
    "fact2_value": "Jaisalmer & Rajasthan",
    "fact3_label": "À PRÉVOIR",
    "fact3_value": "Dates à confirmer pour votre année"
  },
  "page_desert_festival_theme_nav": {
    "nav": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%",
      "height": "",
      "gap": "4px 28px"
    },
    "label": {
      "color": "#999999",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "600",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.5px",
      "lineHeight": "normal",
      "margin": "0 8px 0 0",
      "padding": "0px"
    },
    "link": {
      "color": "#393e3a",
      "backgroundColor": "",
      "fontSize": "14px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.5",
      "margin": "0px",
      "padding": "10px 0",
      "border": "",
      "borderRadius": ""
    }
  },
  "page_baisakhi_guide_intro": {
    "eyebrow": "COMPRENDRE AVANT DE PARTIR",
    "title": "Baisakhi / Vaisakhi : les repères essentiels",
    "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    "fact1_label": "PÉRIODE HABITUELLE",
    "fact1_value": "Avril",
    "fact2_label": "OÙ VOYAGER",
    "fact2_value": "Punjab",
    "fact3_label": "À PRÉVOIR",
    "fact3_value": "Dates à confirmer pour votre année"
  },
  "page_baisakhi_theme_articles": {},
  "page_baisakhi_theme_cta": {},
  "page_baisakhi_theme_why": {},
  "page_buddha_purnima_theme_hero": {},
  "page_buddha_purnima_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Bodhgaya, au temps du Bouddha — voyage autour des festivals en Inde",
    "image": "/ladakh-opt-1600.webp",
    "imageAlt": "Monastère bouddhiste de Thiksey au Ladakh, illustration de la tradition bouddhiste",
    "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    "title": "Bodhgaya, au temps du Bouddha",
    "desc": "Buddha Purnima rassemble les pratiquants autour de lieux essentiels de la tradition bouddhique. Le voyage invite à comprendre et à observer."
  },
  "page_buddha_purnima_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_buddha_purnima_theme_postage": {},
  "page_buddha_purnima_guide_intro": {
    "eyebrow": "COMPRENDRE AVANT DE PARTIR",
    "title": "Buddha Purnima : les repères essentiels",
    "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    "fact1_label": "PÉRIODE HABITUELLE",
    "fact1_value": "Avril–mai",
    "fact2_label": "OÙ VOYAGER",
    "fact2_value": "Bihar & Sarnath",
    "fact3_label": "À PRÉVOIR",
    "fact3_value": "Dates à confirmer pour votre année"
  },
  "page_buddha_purnima_theme_nav": {},
  "page_buddha_purnima_cta": {
    "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
    "title": "Et si nous en parlions ?",
    "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    "buttonText": "Créons votre voyage",
    "buttonLink": "/creer-mon-voyage?envie=Bodhgaya,%20au%20temps%20du%20Bouddha"
  },
  "page_buddha_purnima_theme_articles": {
    "section": {
      "backgroundColor": "#ffffff",
      "margin": "0px",
      "padding": "20px 5vw 80px",
      "border": "0px",
      "borderRadius": "0px",
      "width": "100%"
    },
    "container": {
      "maxWidth": "900px",
      "margin": "0 auto"
    },
    "article": {
      "padding": "40px 0",
      "border": "0px",
      "margin": "0px"
    },
    "eyebrow": {
      "color": "#c6a86d",
      "fontSize": "11px",
      "fontWeight": "600",
      "fontFamily": "",
      "letterSpacing": "1.5px",
      "textTransform": "uppercase",
      "margin": "0 0 24px"
    },
    "title": {
      "color": "#242727",
      "fontSize": "42px",
      "fontWeight": "400",
      "fontFamily": "\"Playfair Display\", serif",
      "letterSpacing": "normal",
      "lineHeight": "normal",
      "margin": "0 0 32px"
    },
    "subtitle": {
      "color": "#242727",
      "fontSize": "16px",
      "fontWeight": "600",
      "fontFamily": "",
      "margin": "32px 0 8px"
    },
    "desc": {
      "color": "#555d55",
      "fontSize": "16px",
      "lineHeight": "1.9",
      "fontFamily": "",
      "margin": "0 0 24px"
    },
    "divider": {
      "border": "none",
      "borderColor": "#e3e3da",
      "margin": "0px"
    },
    "figure": {
      "margin": "0 0 32px 0"
    },
    "image": {
      "width": "100%",
      "height": "auto",
      "borderRadius": "0px"
    },
    "caption": {
      "color": "#767676",
      "fontSize": "13px",
      "lineHeight": "1.5"
    },
    "linksList": {
      "margin": "32px 0 0 0",
      "borderTop": "1px solid #e3e3da"
    },
    "link": {
      "color": "#80612f",
      "fontSize": "15px",
      "fontFamily": "",
      "padding": "16px 0"
    }
  },
  "page_buddha_purnima_theme_guide_intro": {},
  "page_buddha_purnima_nav": [
    {
      "label": "Origines",
      "url": "#origines"
    },
    {
      "label": "Quand",
      "url": "#quand"
    },
    {
      "label": "Traditions",
      "url": "#traditions"
    },
    {
      "label": "Importance",
      "url": "#importance"
    },
    {
      "label": "Saveurs",
      "url": "#saveurs"
    },
    {
      "label": "Le déroulement",
      "url": "#le-deroulement"
    },
    {
      "label": "Les lieux",
      "url": "#les-lieux"
    },
    {
      "label": "Repères pratiques",
      "url": "#reperes-pratiques"
    },
    {
      "label": "Votre visite",
      "url": "#votre-visite"
    },
    {
      "label": "Sources officielles",
      "url": "#sources-officielles"
    }
  ],
  "page_yoga_day_theme_hero": {},
  "page_yoga_day_theme_postage": {},
  "page_yoga_day_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_yoga_day_guide_intro": {
    "eyebrow": "COMPRENDRE AVANT DE PARTIR",
    "title": "La Journée internationale du yoga : les repères essentiels",
    "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    "fact1_label": "PÉRIODE HABITUELLE",
    "fact1_value": "Juin",
    "fact2_label": "OÙ VOYAGER",
    "fact2_value": "Rishikesh",
    "fact3_label": "À PRÉVOIR",
    "fact3_value": "Dates à confirmer pour votre année"
  },
  "page_onam_guide_intro": {
    "eyebrow": "COMPRENDRE AVANT DE PARTIR",
    "title": "Onam : les repères essentiels",
    "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    "fact1_label": "PÉRIODE HABITUELLE",
    "fact1_value": "Août–septembre",
    "fact2_label": "OÙ VOYAGER",
    "fact2_value": "Kerala",
    "fact3_label": "À PRÉVOIR",
    "fact3_value": "Dates à confirmer pour votre année"
  },
  "page_durga_puja_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Kolkata, l’énergie de Durga Puja — voyage autour des festivals en Inde",
    "image": "/varanasi-opt-1600.webp",
    "imageAlt": "Les ghats de Varanasi, illustration d’une étape au bord du Gange",
    "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    "title": "Kolkata, l’énergie de Durga Puja",
    "desc": "Les créations éphémères, les quartiers et la vie collective donnent à Kolkata une atmosphère particulière pendant Durga Puja."
  },
  "page_durga_puja_guide_intro": {
    "eyebrow": "COMPRENDRE AVANT DE PARTIR",
    "title": "Durga Puja : les repères essentiels",
    "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    "fact1_label": "Période habituelle",
    "fact1_value": "Septembre–octobre",
    "fact2_label": "Où voyager",
    "fact2_value": "Bengale",
    "fact3_label": "À prévoir",
    "fact3_value": "Dates à confirmer pour votre année"
  },
  "page_diwali_guide_intro": {
    "eyebrow": "COMPRENDRE AVANT DE PARTIR",
    "title": "Diwali / Deepavali : les repères essentiels",
    "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
    "fact1_label": "Période habituelle",
    "fact1_value": "Octobre–novembre",
    "fact2_label": "Où voyager",
    "fact2_value": "Plusieurs régions de l'Inde",
    "fact3_label": "À prévoir",
    "fact3_value": "Dates à confirmer pour votre année"
  },
  "page_creer_mon_voyage_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Créer mon voyage",
    "image": "",
    "imageAlt": "Créer mon voyage",
    "eyebrow": "VOTRE VOYAGE COMMENCE PAR UN ÉCHANGE",
    "title": "Et si l’Inde devenait\nvotre histoire ?",
    "desc": "Une idée précise ou une simple envie d’Inde : parlons de ce qui vous appelle. Notre équipe vous accompagne en français, depuis la France et depuis l’Inde."
  },
  "page_creer_mon_voyage_theme_hero": {
    "section": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "lineHeight": "",
      "letterSpacing": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "breadcrumbs": {
      "color": "#f5f0e5",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "inherit",
      "textAlign": "left",
      "lineHeight": "1.6",
      "letterSpacing": "normal",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "breadcrumbLink": {
      "color": "#f8e5b8",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "inherit",
      "textAlign": "left",
      "lineHeight": "1.6",
      "letterSpacing": "normal",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "breadcrumbCurrent": {
      "color": "#f5f0e5",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "inherit",
      "textAlign": "left",
      "lineHeight": "1.6",
      "letterSpacing": "normal",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "image": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "lineHeight": "",
      "letterSpacing": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "content": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "lineHeight": "",
      "letterSpacing": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "eyebrow": {
      "color": "#ead2a3",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "inherit",
      "textAlign": "left",
      "lineHeight": "1.85",
      "letterSpacing": "1.8px",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "uppercase",
      "objectPosition": ""
    },
    "title": {
      "color": "#fff8e9",
      "backgroundColor": "",
      "fontSize": "clamp(43px, 4.6vw, 68px)",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "lineHeight": "1.12",
      "letterSpacing": "-1px",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "titleEm": {
      "color": "inherit",
      "backgroundColor": "",
      "fontSize": "inherit",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "",
      "lineHeight": "",
      "letterSpacing": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "desc": {
      "color": "#f4f1e9",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "inherit",
      "textAlign": "left",
      "lineHeight": "1.85",
      "letterSpacing": "normal",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "720px",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "caption": {
      "color": "#ece9df",
      "backgroundColor": "",
      "fontSize": "10px",
      "fontWeight": "400",
      "fontFamily": "inherit",
      "textAlign": "right",
      "lineHeight": "1.5",
      "letterSpacing": "1.5px",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "uppercase",
      "objectPosition": ""
    }
  },
  "page_creer_mon_voyage_theme_contacts": {
    "section": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "lineHeight": "",
      "letterSpacing": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "article": {
      "color": "",
      "backgroundColor": "",
      "fontSize": "",
      "fontWeight": "",
      "fontFamily": "",
      "textAlign": "",
      "lineHeight": "",
      "letterSpacing": "",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "initial": {
      "color": "#817153",
      "backgroundColor": "#f0eee7",
      "fontSize": "38px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "center",
      "lineHeight": "110px",
      "letterSpacing": "normal",
      "margin": "",
      "padding": "",
      "border": "1px solid #d5cdbd",
      "borderRadius": "0",
      "width": "90px",
      "maxWidth": "90px",
      "height": "110px",
      "gap": "",
      "objectFit": "",
      "textTransform": "uppercase",
      "objectPosition": ""
    },
    "eyebrow": {
      "color": "#817153",
      "backgroundColor": "",
      "fontSize": "10px",
      "fontWeight": "400",
      "fontFamily": "inherit",
      "textAlign": "left",
      "lineHeight": "1.5",
      "letterSpacing": "1.4px",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "uppercase",
      "objectPosition": ""
    },
    "title": {
      "color": "#292d2b",
      "backgroundColor": "",
      "fontSize": "34px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "lineHeight": "1.2",
      "letterSpacing": "normal",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "desc": {
      "color": "#424e46",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "inherit",
      "textAlign": "left",
      "lineHeight": "1.8",
      "letterSpacing": "normal",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "phone": {
      "color": "#292d2b",
      "backgroundColor": "",
      "fontSize": "24px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "lineHeight": "1.4",
      "letterSpacing": "normal",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "email": {
      "color": "#123f35",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "inherit",
      "textAlign": "left",
      "lineHeight": "1.6",
      "letterSpacing": "normal",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    },
    "link": {
      "color": "#a8762e",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "500",
      "fontFamily": "inherit",
      "textAlign": "left",
      "lineHeight": "1.5",
      "letterSpacing": "0.5px",
      "margin": "",
      "padding": "",
      "border": "",
      "borderRadius": "",
      "width": "",
      "maxWidth": "",
      "height": "",
      "gap": "",
      "objectFit": "",
      "textTransform": "",
      "objectPosition": ""
    }
  },
  "page_creer_mon_voyage_theme_enquiry": {},
  "page_creer_mon_voyage_theme_why": {},
  "page_creer_mon_voyage_contacts": {
    "india_initial": "VS",
    "india_image": "vishnu-original-opt-960.webp",
    "india_eyebrow": "EN INDE · BIKANER, RAJASTHAN",
    "india_name": "Vishnu Swami",
    "india_desc": "Votre parcours, les rencontres et le regard du terrain.",
    "india_phone": "+91 93514 21959",
    "india_phoneLink": "https://wa.me/919351421959",
    "india_email": "bonjour@indeoravoyages.com",
    "india_linkText": "Écrire sur WhatsApp →",
    "india_linkUrl": "https://wa.me/919351421959",
    "france_initial": "X",
    "france_image": "vishnu-original-opt-960.webp",
    "france_eyebrow": "EN FRANCE · RELATION VOYAGEURS",
    "france_name": "Xavier",
    "france_desc": "Un échange en français pour préparer votre voyage.",
    "france_phone": "+33 7 54 37 66 40",
    "france_phoneLink": "https://wa.me/33754376640",
    "france_email": "xavier@indeoravoyages.com",
    "france_linkText": "",
    "france_linkUrl": ""
  },
  "page_creer_mon_voyage_enquiry": {
    "asideTitle": "Parlons de votre projet de voyage.",
    "asideDesc1": "Vous n’avez pas besoin d’avoir tout décidé. Une période, quelques lieux ou une façon de voyager suffisent pour commencer.",
    "asideDesc2": "Vishnu et l’équipe Indeora vous accompagnent en français pour construire la suite.",
    "asideLinkText": "ÉCRIRE DIRECTEMENT",
    "asideLinkUrl": "mailto:bonjour@indeoravoyages.com",
    "eyebrow": "VOTRE PROJET, EN QUELQUES MOTS",
    "title": "Dessinons le début.",
    "desc": "Ce formulaire prépare un e-mail pour l’interlocuteur choisi. Vous le relisez dans votre messagerie avant de l’envoyer.",
    "nameLabel": "Votre nom",
    "emailLabel": "Votre adresse e-mail",
    "phoneLabel": "Votre téléphone",
    "phonePlaceholder": "Facultatif · avec indicatif du pays",
    "contactLabel": "Votre interlocuteur",
    "contactOptions": "Vishnu · Inde\nXavier · France\nJe souhaite vos conseils",
    "destinationLabel": "La région qui vous attire",
    "destinationOptions": "Je souhaite vos conseils\nRajasthan / Inde du Nord\nTamil Nadu / Kerala / Inde du Sud\nHimalaya & Ladakh\nGange & spiritualité\nYoga & Ayurveda",
    "travelersLabel": "Nombre de voyageurs",
    "travelersDefault": "2",
    "datesLabel": "Dates ou période envisagées",
    "datesPlaceholder": "Par exemple : février, deux semaines",
    "budgetLabel": "Budget indicatif par personne",
    "budgetPlaceholder": "Facultatif · hors vols internationaux",
    "wishesLabel": "Vos envies",
    "wishesPlaceholder": "Ce que vous aimez, les lieux dont vous rêvez, votre rythme…",
    "buttonText": "PRÉPARER MON MESSAGE",
    "note": "Le message s’ouvrira dans votre messagerie. Il sera envoyé uniquement lorsque vous choisirez de l’envoyer.",
    "indiaRecipient": "bonjour@indeoravoyages.com",
    "franceRecipient": "xavier@indeoravoyages.com",
    "step1Title": "Vous partagez vos envies.",
    "step1Desc": "Dates, lieux, rythme, budget : quelques repères suffisent pour commencer.",
    "step2Title": "Nous imaginons le parcours.",
    "step2Desc": "Un itinéraire cohérent, discuté avec vous et ajusté à vos préférences.",
    "step3Title": "Nous précisons les détails.",
    "step3Desc": "Hébergements, accompagnement et prestations figurent dans votre proposition."
  },
  "destinations_map": {
    "eyebrow": "CHOISIR SON INDE",
    "title1": "Un pays. ",
    "title2": "Plusieurs mondes.",
    "desc1": "Une première découverte au Rajasthan, une traversée du Sud, les traditions du Gange ou les horizons du Ladakh : choisir une région donne le ton du voyage.",
    "desc2": "Nous cherchons le bon équilibre entre vos envies, la saison et les distances. Chaque parcours ci-dessous reste un point de départ.",
    "image": "/india-map-vintage-lossless.webp",
    "styles": {
      "section": {
        "backgroundColor": "#303637",
        "margin": "0",
        "padding": "35px 7%",
        "border": "none",
        "borderRadius": "0",
        "width": "100%",
        "height": "auto",
        "gap": "8%"
      },
      "eyebrow": {
        "color": "#e9bf7b",
        "backgroundColor": "transparent",
        "fontSize": "12px",
        "fontWeight": "400",
        "fontFamily": "inherit",
        "fontStyle": "normal",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "1.8px",
        "lineHeight": "1.85",
        "margin": "0",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "auto",
        "height": "auto"
      },
      "title1": {
        "color": "#ffffff",
        "backgroundColor": "transparent",
        "fontSize": "48px",
        "fontWeight": "400",
        "fontFamily": "'Playfair Display', serif",
        "fontStyle": "normal",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.2",
        "margin": "0",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "auto",
        "height": "auto"
      },
      "title2": {
        "color": "#fff3dc",
        "backgroundColor": "transparent",
        "fontSize": "48px",
        "fontWeight": "400",
        "fontFamily": "'Playfair Display', serif",
        "fontStyle": "italic",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.2",
        "margin": "0",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "auto",
        "height": "auto"
      },
      "desc1": {
        "color": "#e4e8d9",
        "backgroundColor": "transparent",
        "fontSize": "17px",
        "fontWeight": "400",
        "fontFamily": "inherit",
        "fontStyle": "normal",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.85",
        "margin": "0 0 18px",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "auto",
        "height": "auto"
      },
      "desc2": {
        "color": "#e4e8d9",
        "backgroundColor": "transparent",
        "fontSize": "17px",
        "fontWeight": "400",
        "fontFamily": "inherit",
        "fontStyle": "normal",
        "textAlign": "left",
        "textTransform": "none",
        "letterSpacing": "normal",
        "lineHeight": "1.85",
        "margin": "0",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "auto",
        "height": "auto"
      },
      "image": {
        "backgroundColor": "transparent",
        "margin": "auto",
        "padding": "0",
        "border": "none",
        "borderRadius": "0",
        "width": "100%",
        "height": "auto",
        "objectFit": "contain",
        "objectPosition": "center"
      }
    },
    "regions": [
      {
        "id": "rajasthan",
        "name": "Rajasthan",
        "link": "/destination-rajasthan"
      },
      {
        "id": "haryana",
        "name": "Haryana",
        "link": "/destination-haryana"
      },
      {
        "id": "punjab",
        "name": "Punjab",
        "link": "/destination-punjab"
      },
      {
        "id": "himachal-pradesh",
        "name": "Himachal Pradesh",
        "link": "/destination-himachal-pradesh"
      },
      {
        "id": "uttarakhand",
        "name": "Uttarakhand",
        "link": "/destination-uttarakhand"
      },
      {
        "id": "uttar-pradesh",
        "name": "Uttar Pradesh",
        "link": "/destination-uttar-pradesh"
      },
      {
        "id": "bihar",
        "name": "Bihar",
        "link": "/destination-bihar"
      },
      {
        "id": "jharkhand",
        "name": "Jharkhand",
        "link": "/destination-jharkhand"
      },
      {
        "id": "west-bengal",
        "name": "West Bengal",
        "link": "/destination-west-bengal"
      },
      {
        "id": "odisha",
        "name": "Odisha",
        "link": "/destination-odisha"
      },
      {
        "id": "chhattisgarh",
        "name": "Chhattisgarh",
        "link": "/destination-chhattisgarh"
      },
      {
        "id": "andhra-pradesh",
        "name": "Andhra Pradesh",
        "link": "/destination-andhra-pradesh"
      },
      {
        "id": "telangana",
        "name": "Telangana",
        "link": "/destination-telangana"
      },
      {
        "id": "tamil-nadu",
        "name": "Tamil Nadu",
        "link": "/destination-tamil-nadu"
      },
      {
        "id": "kerala",
        "name": "Kerala",
        "link": "/destination-kerala"
      },
      {
        "id": "karnataka",
        "name": "Karnataka",
        "link": "/destination-karnataka"
      },
      {
        "id": "maharashtra",
        "name": "Maharashtra",
        "link": "/destination-maharashtra"
      },
      {
        "id": "madhya-pradesh",
        "name": "Madhya Pradesh",
        "link": "/destination-madhya-pradesh"
      },
      {
        "id": "gujarat",
        "name": "Gujarat",
        "link": "/destination-gujarat"
      }
    ]
  },
  "page_jammu-and-kashmir_hero": {
    "eyebrow": "JAMMU-AND-KASHMIR",
    "caption": "",
    "creditLabel": "Crédit photo",
    "bgImage": "/uploads/logo-1793778022188.png"
  },
  "page_jammu-and-kashmir_guide": {
    "title": "Jammu-and-kashmir",
    "tagline": "Palais, villes peintes et routes du désert.",
    "description": "Le Rajasthan attire par ses palais, mais son intérêt se prolonge dans les marchés, les ateliers et les campagnes. Les grandes villes peuvent former l’ossature du voyage ; les étapes intermédiaires lui donnent une dimension plus personnelle.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l'Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-rajasthan-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Rajasthan relie les anciennes cours rajputes aux paysages du Thar et des Aravalli. Les forts et les palais racontent l’organisation du pouvoir, mais les villes habitées, les marchés et les villages donnent au patrimoine sa dimension quotidienne.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-rajasthan-960.webp",
    "storyImageCaption": "Le fort de Mehrangarh, à Jodhpur",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard.",
    "storyImageWidth": "420px",
    "storyImageHeight": "280px"
  },
  "page_ladakh_hero": {
    "eyebrow": "LADAKH",
    "caption": "",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-ladakh-1600.webp"
  },
  "page_ladakh_guide": {
    "title": "Ladakh",
    "tagline": "Palais, villes peintes et routes du désert.",
    "description": "Le Rajasthan attire par ses palais, mais son intérêt se prolonge dans les marchés, les ateliers et les campagnes. Les grandes villes peuvent former l’ossature du voyage ; les étapes intermédiaires lui donnent une dimension plus personnelle.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l'Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-rajasthan-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Rajasthan relie les anciennes cours rajputes aux paysages du Thar et des Aravalli. Les forts et les palais racontent l’organisation du pouvoir, mais les villes habitées, les marchés et les villages donnent au patrimoine sa dimension quotidienne.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-rajasthan-960.webp",
    "storyImageCaption": "Le fort de Mehrangarh, à Jodhpur",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard.",
    "storyImageWidth": "",
    "storyImageHeight": ""
  },
  "page_meghalaya_hero": {
    "eyebrow": "MEGHALAYA",
    "caption": "",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-meghalaya-1600.webp"
  },
  "page_meghalaya_guide": {
    "title": "Meghalaya",
    "tagline": "Collines, ponts vivants et villages du Nord-Est.",
    "description": "Le Meghalaya demande de choisir entre le plaisir de la route et le temps de la marche. Les communautés khasi, jaintia et garo possèdent des traditions distinctes ; les villages et ponts de racines se découvrent avec cette diversité en tête.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-rajasthan-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Meghalaya rassemble notamment les cultures khasi, jaintia et garo. Ses collines, ses cascades et ses paysages façonnés par la pluie invitent à relier la découverte de la nature à celle des communautés qui y vivent.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-meghalaya-960.webp",
    "storyImageCaption": "Un pont de racines vivantes du Meghalaya",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard.",
    "storyImageWidth": "",
    "storyImageHeight": ""
  },
  "page_assam_hero": {
    "eyebrow": "ASSAM",
    "caption": "",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-assam-1600.webp"
  },
  "page_assam_guide": {
    "title": "Assam",
    "tagline": "Le Brahmapoutre, le thé et les îles vivantes.",
    "description": "L’Assam s’organise autour du Brahmapoutre : ses villes, ses cultures de thé, ses îles et ses réserves naturelles. Un parcours peut réunir patrimoine vivant et nature sans multiplier les longues traversées.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-assam-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Le Brahmapoutre relie les villes, les terres agricoles et les paysages de l’Assam. À Sivasagar, les monuments des souverains Ahom rappellent une histoire propre à la région ; à Guwahati, les lieux de culte donnent un autre éclairage sur la vie du fleuve.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-assam-960.webp",
    "storyImageCaption": "Rang Ghar, à Sivasagar",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard.",
    "storyImageWidth": "",
    "storyImageHeight": ""
  },
  "page_arunachal-pradesh_hero": {
    "eyebrow": "Arunachal Pradesh",
    "caption": "Le monastère de Tawang",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-arunachal-pradesh-1600.webp"
  },
  "page_arunachal-pradesh_guide": {
    "title": "Arunachal Pradesh",
    "tagline": "Monastères et vallées aux confins de l’Himalaya.",
    "description": "Les distances, les reliefs et la diversité des communautés empêchent de résumer l’Arunachal à une seule route. Tawang, Ziro et les forêts orientales correspondent à des voyages différents : mieux vaut choisir une zone et lui laisser du temps.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-arunachal-pradesh-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "L’Arunachal se découvre à travers plusieurs vallées et communautés, dont les histoires ne se confondent pas. Les monastères de Tawang, les vestiges de Malinithan et les paysages forestiers montrent différentes facettes de cette région himalayenne.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-arunachal-pradesh-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "La vallée de Mechuka",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_nagaland_hero": {
    "eyebrow": "Nagaland",
    "caption": "Les paysages de la vallée de Dzükou",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-nagaland-1600.webp"
  },
  "page_nagaland_guide": {
    "title": "Nagaland",
    "tagline": "Tissages, villages et mémoires du Nord-Est.",
    "description": "Le Nagaland rassemble plusieurs communautés, langues et traditions. Un voyage attentif évite de les confondre et laisse le guide situer les objets, les vêtements et les récits dans leur contexte.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-nagaland-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "Les communautés naga possèdent des traditions distinctes. Kohima porte aussi la mémoire de la Seconde Guerre mondiale, tandis que Dimapur conserve des vestiges kachari. Ces lectures du passé complètent la découverte des villages et des paysages.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-nagaland-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Le village de Khonoma",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_manipur_hero": {
    "eyebrow": "MANIPUR",
    "caption": "Le lac Loktak",
    "creditLabel": "Crédit photo",
    "bgImage": "/state-hero-manipur-1600.webp"
  },
  "page_manipur_guide": {
    "title": "Manipur",
    "tagline": "Lac, arts de scène et cultures de la vallée.",
    "description": "Le Manipur possède un patrimoine propre qui ne se réduit pas à une étape du Nord-Est. Toute idée de séjour doit cependant être évaluée à partir de la situation locale au moment du départ, avant de construire un programme.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-manipur-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "À Imphal, Kangla conserve la mémoire des souverains meitei. Les sanctuaires, les marchés et les paysages de la vallée permettent d’aborder d’autres aspects du Manipur, dont les traditions méritent une présentation nuancée.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-manipur-960.webp",
    "storyImageCaption": "Kangla, à Imphal",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard.",
    "storyImageWidth": "",
    "storyImageHeight": ""
  },
  "page_mizoram_hero": {
    "eyebrow": "MIZORAM",
    "caption": "Aizawl, une ville sur les collines",
    "creditLabel": "Crédit photo",
    "bgImage": "/uploads/1793866332227-ChatGPT_Image_Aug_5__2026__04_10_21_PM.png"
  },
  "page_mizoram_guide": {
    "title": "Manipur",
    "tagline": "Lac, arts de scène et cultures de la vallée.",
    "description": "Le Manipur possède un patrimoine propre qui ne se réduit pas à une étape du Nord-Est. Toute idée de séjour doit cependant être évaluée à partir de la situation locale au moment du départ, avant de construire un programme.",
    "breadcrumb": "Toutes les destinations",
    "eyebrow": "État de l’Inde",
    "exploreLink": "Explorer cette destination",
    "mapImage": "",
    "nav1": "Histoire",
    "nav2": "Lieux à découvrir",
    "nav3": "Arts & métiers",
    "nav4": "À table",
    "nav5": "Fêtes",
    "nav6": "Votre voyage",
    "navImage": "/state-hero-mizoram-1600.webp",
    "storyEyebrow": "COMPRENDRE LE TERRITOIRE",
    "storyTitle": "Une histoire, plusieurs regards.",
    "storyDesc1": "À Imphal, Kangla conserve la mémoire des souverains meitei. Les sanctuaires, les marchés et les paysages de la vallée permettent d’aborder d’autres aspects du Manipur, dont les traditions méritent une présentation nuancée.",
    "storyDesc2": "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.",
    "storyImage": "/state-editorial-manipur-960.webp",
    "storyImageWidth": "",
    "storyImageHeight": "",
    "storyImageCaption": "Kangla, à Imphal",
    "placesEyebrow": "DES ÉTAPES À CHOISIR SELON VOS ENVIES",
    "placesTitle": "Les lieux, leurs histoires et votre regard."
  },
  "page_inde_du_nord_histoire": {
    "title": "Quelques repères pour lire son histoire.",
    "image": "/taj-opt-1600.webp",
    "imageAlt": "Le Taj Mahal à Agra, pour relier le Rajasthan à l’histoire du Nord.",
    "caption": "Le Taj Mahal à Agra, pour relier le Rajasthan à l’histoire du Nord.",
    "desc1": "Bien avant les palais actuels, la région accueillait des communautés agricoles et des échanges commerciaux. Kalibangan, dans le nord du Rajasthan, témoigne de la civilisation de l’Indus. Les routes caravanières ont ensuite relié le désert aux grands marchés du sous-continent, créant des richesses dont les demeures marchandes gardent la trace.",
    "desc2": "Au Moyen Âge, plusieurs dynasties rajputes développent leurs royaumes. Le Mewar, autour de Chittorgarh puis d’Udaipur, et le Marwar, autour de Jodhpur, possèdent des histoires distinctes. Les forteresses protègent des territoires, mais abritent aussi des palais, des temples et une vie de cour. Les relations avec les souverains moghols mêlent selon les périodes alliances, mariages politiques et conflits.",
    "desc3": "À partir du XIXe siècle, les États princiers conservent leurs souverains sous la prépondérance britannique. Après l’indépendance de l’Inde en 1947, leur intégration construit progressivement le Rajasthan moderne. Le 30 mars 1949 est une date majeure de cette union ; les ajustements territoriaux se poursuivent ensuite. Les palais devenus musées ou hôtels permettent aujourd’hui d’approcher ce passé, sans oublier la société contemporaine qui les entoure."
  },
  "page_inde_du_nord_lieux": {
    "title": "Les villes et les lieux à découvrir.",
    "image": "/jaipur-opt-1600.webp",
    "imageAlt": "Le Hawa Mahal, au cœur de Jaipur.",
    "caption": "Le Hawa Mahal, au cœur de Jaipur.",
    "city1_title": "Jaipur : urbanisme, palais et savoir-faire.",
    "city1_desc": "Fondée en 1727 par Sawai Jai Singh II, Jaipur est une capitale planifiée. Le City Palace raconte la vie de cour ; le Jantar Mantar montre l’importance de l’astronomie ; le Hawa Mahal permet de comprendre une architecture pensée pour regarder la rue. À proximité, Amber relie fortifications et décors de palais. Les bazars et les ateliers de bijoux ou d’impression textile complètent les visites.",
    "city2_title": "Jodhpur : le Marwar autour de Mehrangarh.",
    "city2_desc": "Le fort Mehrangarh domine la vieille ville et présente armes, peintures et objets de cour. En contrebas, ruelles et maisons bleues conduisent aux marchés autour de la tour de l’horloge. Jaswant Thada offre une autre lecture de l’architecture funéraire royale. Dans les environs, une visite préparée avec des habitants permet de découvrir poterie, tissage et modes de vie ruraux.",
    "city3_title": "Udaipur : les lacs et l’histoire du Mewar.",
    "city3_desc": "Le City Palace surplombe le lac Pichola. Le temple Jagdish, les petites rues et les ateliers de peinture miniature invitent à marcher entre deux visites. Une sortie sur le lac dépend des conditions du jour. Udaipur convient aux voyageurs qui souhaitent mêler patrimoine, promenades et temps libre, avec au moins deux nuits pour éviter une découverte trop rapide.",
    "city4_title": "Bikaner : une ville du désert qui se vit à pied.",
    "city4_desc": "Le fort Junagarh se distingue par ses cours et ses décors, tandis que la vieille ville conserve havelis, temples jaïns et commerces. Bikaner est aussi connue pour ses spécialités salées et sa peinture miniature. Les environs ouvrent sur les villages et les paysages du Thar. C’est notre région d’ancrage : nous aimons y montrer le quotidien autant que les monuments.",
    "city5_title": "Jaisalmer : une cité de grès dans le Thar.",
    "city5_desc": "Le fort et les havelis témoignent des anciennes routes commerciales. Une partie de la cité fortifiée demeure habitée : on la visite en respectant ses résidents et la fragilité du patrimoine. Au-delà des excursions dans les dunes, les villages, les points d’eau et les musiques du désert donnent du sens à cette étape. L’éloignement demande de prévoir suffisamment de temps.",
    "city6_title": "Shekhawati, Bundi et les étapes moins connues.",
    "city6_desc": "Mandawa et Nawalgarh sont réputées pour leurs havelis peintes, héritage de familles marchandes. Bundi offre palais, peintures et puits à degrés. Chittorgarh éclaire l’histoire du Mewar ; Ranakpur permet de découvrir l’architecture jaïne. Pushkar et Ajmer rapprochent traditions hindoues et soufies. Ces étapes se choisissent selon vos intérêts, plutôt que comme une liste à compléter.",
    "city7_title": "Delhi et Agra : comprendre le patrimoine du Nord.",
    "city7_desc": "Delhi permet de relier le Qutb Minar, le tombeau de Humayun et les quartiers d’Old Delhi à la capitale contemporaine. À Agra, le Taj Mahal est un mausolée moghol ; le fort d’Agra éclaire la vie et le pouvoir de cette dynastie. Fatehpur Sikri peut compléter cette lecture selon le parcours. Ces étapes enrichissent un voyage au Rajasthan, mais demandent des nuits et du temps de transport supplémentaires : elles ne sont pas des excursions depuis Jaipur.",
    "city8_title": "Nature : Ranthambore et Bharatpur.",
    "city8_desc": "Ranthambore associe forêt, vestiges et observation de la faune, dont le tigre, sans garantie de rencontre. Le parc de Keoladeo, à Bharatpur, intéresse les amateurs d’oiseaux et de marche douce. Les saisons, les zones ouvertes et les disponibilités conditionnent les visites. Un safari ne remplace pas le temps nécessaire aux villes : il ajoute une autre dimension au parcours."
  },
  "page_inde_du_nord_lecture1": {
    "title": "Prendre le temps de découvrir.",
    "desc1": "Le Nord relie le patrimoine moghol aux paysages du Rajasthan. Nous alternons les grands sites et les haltes qui permettent de regarder le quotidien.",
    "desc2": "Votre itinéraire se construit à partir de vos dates, de la durée du séjour et des distances entre les étapes. Nous vous aidons à choisir une région ou à en associer plusieurs lorsque le rythme le permet."
  },
  "page_inde_du_nord_cards": [
    {
      "link": "/rajasthan",
      "image": "/jaipur-opt-960.webp",
      "alt": "De palais en villages",
      "eyebrow": "15 jours suggérés",
      "title": "De palais en villages",
      "desc": "Le Rajasthan emblématique, à votre rythme.",
      "linkText": "Découvrir ce voyage"
    },
    {
      "link": "/rajasthan-rural",
      "image": "/guide-reference-opt-942.webp",
      "alt": "Le Rajasthan rural",
      "eyebrow": "Voyage à personnaliser",
      "title": "Le Rajasthan rural",
      "desc": "Désert, villages et paysages sauvages.",
      "linkText": "Découvrir ce voyage"
    }
  ],
  "circuit_rajasthan_theme_hero": {
    "section": {
      "backgroundColor": "",
      "margin": "-102px 0 0 0",
      "padding": "0px",
      "border": "",
      "borderRadius": "",
      "width": "100%",
      "height": "620px"
    },
    "image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover",
      "objectPosition": "center",
      "margin": "0px",
      "padding": "0px"
    },
    "breadcrumbs": {
      "color": "#f5f0e5",
      "backgroundColor": "",
      "fontSize": "12px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.6",
      "margin": "0px",
      "padding": "0px"
    },
    "content": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "width": "",
      "maxWidth": "900px"
    },
    "eyebrow": {
      "color": "#ead2a3",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "1.8px",
      "lineHeight": "1.6",
      "margin": "0 0 16px",
      "padding": "0px"
    },
    "title": {
      "color": "#fff8e9",
      "backgroundColor": "",
      "fontSize": "68px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "-1px",
      "lineHeight": "1.12",
      "margin": "0 0 24px",
      "padding": "0px"
    },
    "desc": {
      "color": "#f4f1e9",
      "backgroundColor": "",
      "fontSize": "17px",
      "fontWeight": "400",
      "fontFamily": "'DM Sans', sans-serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "",
      "lineHeight": "1.85",
      "margin": "0px",
      "padding": "0px"
    }
  },
  "circuit_rajasthan_related_journeys": {
    "eyebrow": "PROLONGER L’INSPIRATION",
    "title": "D’autres itinéraires à découvrir.",
    "allLinkText": "Toute notre collection →",
    "allLinkUrl": "/voyages",
    "journeys": [
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Rajasthan, à hauteur de village",
        "desc": "Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.",
        "image": "/jaipur-opt-960.webp",
        "link": "/rajasthan-rural",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Taj Mahal & les tigres.",
        "desc": "Neuf jours entre patrimoine moghol, jungle et villages du Rajasthan.",
        "image": "/taj-opt-960.webp",
        "link": "/triangle-or-tigres",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Les parfums du Sud.",
        "desc": "Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape.",
        "image": "/south-reference-opt-942.webp",
        "link": "/parfums-du-sud",
        "linkText": "Découvrir le parcours →"
      }
    ]
  },
  "circuit_triangle_or_tigres_hero": {
    "eyebrow": "INDE DU NORD · PALAIS & VIE SAUVAGE",
    "title": "Le Taj Mahal\n& les tigres.",
    "desc": "Neuf jours entre patrimoine moghol, jungle et villages du Rajasthan.",
    "image": "/taj-opt-1600.webp",
    "imageAlt": "Le Taj Mahal et ses jardins à Agra"
  },
  "circuit_triangle_or_tigres_related_journeys": {
    "eyebrow": "PROLONGER L’INSPIRATION",
    "title": "D’autres itinéraires à découvrir.",
    "allLinkText": "Toute notre collection →",
    "allLinkUrl": "/voyages",
    "journeys": [
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Rajasthan, à hauteur de village",
        "desc": "Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.",
        "image": "/jaipur-opt-960.webp",
        "link": "/triangle-or-tigres-rural",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Le Taj Mahal & les tigres.",
        "desc": "Neuf jours entre patrimoine moghol, jungle et villages du Rajasthan.",
        "image": "/taj-opt-960.webp",
        "link": "/triangle-or-tigres",
        "linkText": "Découvrir le parcours →"
      },
      {
        "eyebrow": "UNE AUTRE FAÇON DE VOYAGER",
        "title": "Les parfums du Sud.",
        "desc": "Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape.",
        "image": "/south-reference-opt-942.webp",
        "link": "/parfums-du-sud",
        "linkText": "Découvrir le parcours →"
      }
    ]
  },
  "circuit_triangle_or_tigres_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "circuit_triangle_or_tigres_facts": {
    "dureeLabel": "DURÉE SUGGÉRÉE",
    "dureeValue": "9 jours / 8 nuits",
    "faconLabel": "LA FAÇON DE VOYAGER",
    "faconValue": "Privé · Sur mesure",
    "equipeLabel": "VOTRE ÉQUIPE",
    "equipeValue": "Accompagnement francophone"
  },
  "circuit_triangle_or_tigres_chapters": {
    "link1": "L’essentiel",
    "link2": "Le parcours détaillé",
    "link3": "Votre confort",
    "link4": "D’autres idées de voyage",
    "link5": "Personnaliser ce voyage"
  },
  "circuit_triangle_or_tigres_highlights": {
    "eyebrow": "LES MOMENTS DU VOYAGE",
    "title": "Ce qui donne son caractère au parcours.",
    "item1Number": "01",
    "item1Text": "Le Taj Mahal et le patrimoine moghol",
    "item2Number": "02",
    "item2Text": "Des safaris à Ranthambore",
    "item3Number": "03",
    "item3Text": "Pachewar et les quartiers de Jaipur"
  },
  "circuit_triangle_or_tigres_fil_voyage": {
    "title": "Le fil du voyage.",
    "route": "Delhi · Agra · Ranthambore · Pachewar · Jaipur",
    "desc": "Le programme ci-dessous est une proposition à personnaliser. Les horaires, les prestations et les visites seront précisés avant confirmation."
  },
  "circuit_triangle_or_tigres_rythme": {
    "eyebrow": "LE RYTHME DE CE PARCOURS",
    "title": "Le patrimoine et les safaris",
    "desc1": "Les visites urbaines et les sorties dans le parc demandent des rythmes différents. Les créneaux, zones et autorisations de safari sont précisés selon les disponibilités.",
    "desc2": "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
  },
  "circuit_triangle_or_tigres_reading_advice": {
    "eyebrow": "POUR PRÉPARER CE PARCOURS",
    "desc": "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.",
    "link1Text": "Choisir la saison",
    "link1Url": "/quand-partir-inde",
    "link2Text": "Comprendre l’accompagnement",
    "link2Url": "/voyage-chauffeur",
    "link3Text": "Préparer le départ",
    "link3Url": "/conseils-pratiques"
  },
  "circuit_triangle_or_tigres_programme": {
    "eyebrow": "VOTRE VOYAGE, JOUR APRÈS JOUR",
    "title": "Le programme, jour par jour.",
    "ctaText": "PERSONNALISER CE PARCOURS",
    "ctaLink": "/creer-mon-voyage",
    "days": [
      {
        "dayNumber": "01",
        "title": "Arrivée à Delhi",
        "desc": "Accueil à l’aéroport, installation et premières découvertes selon votre arrivée.",
        "night": "Nuit : Delhi"
      },
      {
        "dayNumber": "02",
        "title": "Delhi  Agra",
        "desc": "Route vers Agra et découverte du fort selon le programme retenu.",
        "night": "Nuit : Agra"
      },
      {
        "dayNumber": "03",
        "title": "Taj Mahal  Ranthambore",
        "desc": "Visite du Taj Mahal hors vendredi, puis route vers Ranthambore.",
        "night": "Nuit : Ranthambore"
      },
      {
        "dayNumber": "04",
        "title": "Ranthambore",
        "desc": "Safaris à organiser selon les créneaux disponibles. Les observations de faune ne sont jamais garanties.",
        "night": "Nuit : Ranthambore"
      },
      {
        "dayNumber": "05",
        "title": "Ranthambore  Pachewar",
        "desc": "Route vers Pachewar et halte dans un Rajasthan rural.",
        "night": "Nuit : Pachewar"
      },
      {
        "dayNumber": "06",
        "title": "Pachewar  Jaipur",
        "desc": "Prenez le temps d’une promenade avant de rejoindre Jaipur.",
        "night": "Nuit : Jaipur"
      },
      {
        "dayNumber": "07",
        "title": "Jaipur",
        "desc": "Découvrez Amber, les marchés et les palais selon vos envies.",
        "night": "Nuit : Jaipur"
      },
      {
        "dayNumber": "08",
        "title": "Jaipur  Delhi",
        "desc": "Retour vers la capitale et dernière soirée avant le départ.",
        "night": "Nuit : Delhi"
      },
      {
        "dayNumber": "09",
        "title": "Départ de Delhi",
        "desc": "Transfert à l’aéroport selon vos horaires.",
        "night": "Fin du voyage"
      }
    ]
  },
  "page_inde_du_sud_nav": [
    {
      "label": "La région",
      "url": "#comprendre"
    },
    {
      "label": "Géographie",
      "url": "#geographie"
    },
    {
      "label": "Histoire",
      "url": "#histoire"
    },
    {
      "label": "Lieux à visiter",
      "url": "#lieux"
    },
    {
      "label": "Saveurs",
      "url": "#saveurs"
    },
    {
      "label": "Vie locale",
      "url": "#vie-locale"
    },
    {
      "label": "Préparer le voyage",
      "url": "#preparer"
    },
    {
      "label": "Idées de voyage",
      "url": "#idees-voyage"
    }
  ],
  "page_inde_du_sud_cards": [
    {
      "link": "/parfums-du-sud",
      "image": "/uploads/carte-1-default.jpg",
      "alt": "Du Tamil Nadu au Kerala",
      "eyebrow": "12 jours suggérés",
      "title": "Du Tamil Nadu au Kerala",
      "desc": "Des temples aux backwaters, entre culture et douceur.",
      "linkText": "Découvrir ce voyage"
    },
    {
      "link": "/karnataka",
      "image": "/uploads/carte-2-default.jpg",
      "alt": "Le Karnataka, terres de royaumes",
      "eyebrow": "Voyage à personnaliser",
      "title": "Le Karnataka, terres de royaumes",
      "desc": "Mysore, Coorg et Hampi, avant Goa.",
      "linkText": "Découvrir ce voyage"
    }
  ],
  "circuit_ladakh_essentiel_hero": {
    "eyebrow": "VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE",
    "title": "Le Ladakh, l’essentiel",
    "desc": "Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.",
    "image": "/ladakh-opt-1600.webp",
    "imageAlt": "Le Ladakh, l’essentiel"
  },
  "circuit_ladakh_essentiel_fil_voyage": {
    "title": "L’esprit du voyage.",
    "route": "",
    "desc": "Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment."
  },
  "circuit_ladakh_essentiel_theme_postage": {
    "section": {
      "backgroundColor": "#f6eedb",
      "margin": "-47px auto 28px",
      "padding": "18px 26px 18px 90px",
      "border": "1px solid #ded1b1",
      "borderRadius": "0px",
      "width": "72.6%",
      "height": "",
      "gap": "25px"
    },
    "copy": {
      "backgroundColor": "transparent",
      "margin": "0px",
      "padding": "0px",
      "width": "auto",
      "maxWidth": "760px"
    },
    "eyebrow": {
      "color": "#946d3e",
      "backgroundColor": "",
      "fontSize": "11px",
      "fontWeight": "400",
      "fontFamily": "",
      "textAlign": "left",
      "textTransform": "uppercase",
      "letterSpacing": "2px",
      "lineHeight": "1.6",
      "margin": "0 0 8px",
      "padding": "0px"
    },
    "title": {
      "color": "#244330",
      "backgroundColor": "",
      "fontSize": "25px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.22",
      "margin": "0 0 9px",
      "padding": "0px"
    },
    "desc": {
      "color": "#5a604c",
      "backgroundColor": "",
      "fontSize": "15px",
      "fontWeight": "400",
      "fontFamily": "'Playfair Display', serif",
      "textAlign": "left",
      "textTransform": "none",
      "letterSpacing": "normal",
      "lineHeight": "1.55",
      "margin": "0px",
      "padding": "0px"
    },
    "seal": {
      "backgroundColor": "",
      "margin": "0px",
      "padding": "0px",
      "border": "0px",
      "borderRadius": "50%",
      "width": "138px",
      "height": "138px"
    }
  },
  "circuit_ladakh_essentiel_chapters": {
    "link1": "L’essentiel",
    "link2": "Le parcours détaillé",
    "link3": "Votre confort",
    "link4": "D’autres idées de voyage",
    "link5": "Personnaliser ce voyage"
  },
  "circuit_ladakh_essentiel_programme": {
    "eyebrow": "LES GRANDES ÉTAPES",
    "title": "Un fil conducteur. ",
    "titleHighlight": "Votre liberté.",
    "desc": "Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.",
    "ctaText": "",
    "ctaLink": "",
    "days": [
      {
        "dayNumber": "01",
        "number": "01",
        "title": "Delhi & Leh",
        "desc": "Arriver à Leh et commencer par du repos. Nous ne concentrons pas les visites dès l’arrivée.",
        "night": ""
      },
      {
        "dayNumber": "02",
        "number": "02",
        "title": "Autour de Leh",
        "desc": "Découvrir les monastères et les villages en fonction de votre adaptation à l’altitude.",
        "night": ""
      },
      {
        "dayNumber": "03",
        "number": "03",
        "title": "La vallée de Nubra",
        "desc": "Traverser les paysages d’altitude lorsque les accès et les autorisations le permettent.",
        "night": ""
      },
      {
        "dayNumber": "04",
        "number": "04",
        "title": "Pangong & retour",
        "desc": "Préparer cette étape selon les conditions, votre état et les temps de route. Le programme peut rester autour de Leh si cela convient mieux.",
        "night": ""
      }
    ]
  },
  "page_voyages_intro": {
    "title": "Tout commence par votre rythme.",
    "desc1": "Préférez-vous approfondir une région ou relier plusieurs univers ? Aimez-vous les visites guidées, les journées libres ou un mélange des deux ? Nous cherchons avec vous le bon équilibre.",
    "desc2": "Les durées proposées ne constituent pas des départs fixes. Le programme final et les prestations seront précisés dans votre devis personnalisé."
  },
  "inspirations_seasons": {
    "janvier": {
      "eyebrow": "JANVIER",
      "title": "L'année commence en couleurs.",
      "cards": [
        {
          "image": "/holi-opt-960.webp",
          "imageAlt": "Holi, le printemps en couleurs",
          "eyebrow": "Février–mars · Rajasthan & Inde du Nord",
          "title": "Holi, le printemps en couleurs",
          "desc": "La fête des couleurs marque le printemps. Elle se vit différemment d'une ville à l'autre, entre rencontres, musique et célébrations.",
          "link": "/holi"
        },
        {
          "image": "/detail-rhythm.jpg",
          "imageAlt": "Ahmedabad, le ciel en fête",
          "eyebrow": "Janvier · Gujarat",
          "title": "Ahmedabad, le ciel en fête",
          "desc": "Les cerfs-volants transforment le ciel d'Ahmedabad autour d'Uttarayan. Le regard se porte vers les toits, les ateliers et les gestes de ceux qui préparent la fête.",
          "link": "/cerfs-volants"
        },
        {
          "image": "/jaipur-opt-960.webp",
          "imageAlt": "Le désert se met à chanter",
          "eyebrow": "Hiver · Jaisalmer & Rajasthan",
          "title": "Le désert se met à chanter",
          "desc": "La culture du désert se raconte à travers ses musiques, ses costumes et ses rassemblements. Une occasion de découvrir le Rajasthan sous un autre angle.",
          "link": "/desert-festival"
        }
      ]
    },
    "avril": {
      "eyebrow": "AVRIL",
      "title": "Le temps des traditions vivantes.",
      "cards": [
        {
          "image": "/artisan-reference-opt-946.webp",
          "imageAlt": "Baisakhi, le Punjab en fête",
          "eyebrow": "Avril · Punjab",
          "title": "Baisakhi, le Punjab en fête",
          "desc": "Une fête liée aux récoltes et à l'histoire sikhe, qui invite à découvrir le Punjab et Amritsar avec un regard attentif.",
          "link": "/baisakhi"
        },
        {
          "image": "/varanasi-opt-960.webp",
          "imageAlt": "Bodhgaya, au temps du Bouddha",
          "eyebrow": "Avril–mai · Bihar & Sarnath",
          "title": "Bodhgaya, au temps du Bouddha",
          "desc": "Buddha Purnima rassemble les pratiquants autour de lieux essentiels de la tradition bouddhique. Le voyage invite à comprendre et à observer.",
          "link": "/buddha-purnima"
        },
        {
          "image": "/rishikesh-source-opt-960.webp",
          "imageAlt": "Pratique du yoga face au Gange à Rishikesh",
          "eyebrow": "Juin · Rishikesh",
          "title": "Le yoga au bord du Gange",
          "desc": "Un temps pour découvrir la pratique du yoga dans son contexte indien, au-delà d'une simple séance.",
          "link": "/yoga-day"
        }
      ]
    },
    "juillet": {
      "eyebrow": "JUILLET",
      "title": "La nature et les cultures en fête.",
      "cards": [
        {
          "image": "/kerala-opt-960.webp",
          "imageAlt": "Onam, le Kerala en partage",
          "eyebrow": "Août–septembre · Kerala",
          "title": "Onam, le Kerala en partage",
          "desc": "Au Kerala, Onam réunit traditions, décors floraux et repas de fête. Une découverte de la culture locale à travers ses gestes et ses saveurs.",
          "link": "/onam"
        }
      ]
    },
    "octobre": {
      "eyebrow": "OCTOBRE",
      "title": "La saison des lumières.",
      "cards": [
        {
          "image": "/artisan-reference-opt-946.webp",
          "imageAlt": "Kolkata, l'énergie de Durga Puja",
          "eyebrow": "Septembre–octobre · Bengale",
          "title": "Kolkata, l'énergie de Durga Puja",
          "desc": "Les créations éphémères, les quartiers et la vie collective donnent à Kolkata une atmosphère particulière pendant Durga Puja.",
          "link": "/durga-puja"
        },
        {
          "image": "/varanasi-opt-960.webp",
          "imageAlt": "Diwali, une Inde de lumière",
          "eyebrow": "Octobre–novembre · Plusieurs régions de l'Inde",
          "title": "Diwali, une Inde de lumière",
          "desc": "La fête des lumières se déploie dans les maisons, les rues et les lieux de pratique. Ses traditions varient selon les régions.",
          "link": "/diwali"
        },
        {
          "image": "/pushkar-opt-960.webp",
          "imageAlt": "Pushkar, le Rajasthan se rassemble",
          "eyebrow": "Automne · Pushkar & Rajasthan",
          "title": "Pushkar, le Rajasthan se rassemble",
          "desc": "La foire et le pèlerinage de Pushkar réunissent plusieurs facettes du Rajasthan. Le voyage demande de distinguer les manifestations et les temps religieux.",
          "link": "/pushkar"
        }
      ]
    }
  },
  "page_desert_festival_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Le désert se met à chanter — voyage autour des festivals en Inde",
    "image": "/jaipur-opt-1600.webp",
    "imageAlt": "Architecture du Rajasthan, illustration de la région",
    "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    "title": "Le désert se met à chanter",
    "desc": "La culture du désert se raconte à travers ses musiques, ses costumes et ses rassemblements. Une occasion de découvrir le Rajasthan sous un autre angle."
  },
  "page_onam_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbDestinations": "Inspirations",
    "breadcrumbText": "Onam, le Kerala en partage — voyage autour des festivals en Inde",
    "image": "/kerala-opt-1600.webp",
    "imageAlt": "Onam, le Kerala en partage",
    "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
    "title": "Onam, le Kerala en partage",
    "desc": "Au Kerala, Onam réunit traditions, décors floraux et repas de fête. Une découverte de la culture locale à travers ses gestes et ses saveurs."
  },
  "page_esprit_indeora_hero": {
    "image": "/indeora-values-original-opt-1200.webp",
    "imageAlt": "Photographie du site Indeora : les temples sculptés d’Ellora",
    "eyebrow": "L’ESPRIT INDEORA",
    "title": "Voyager moins vite.\nRessentir davantage.",
    "desc": "Une Inde humaine, vivante et sensible. Notre façon de voyager commence par l’attention que l’on porte aux lieux et à ceux qui les habitent."
  },
  "page_esprit_indeora_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_esprit_indeora_nav": [
    {
      "label": "Le temps retrouve sa place.",
      "url": "#lecture-1"
    },
    {
      "label": "Là où les histoires commencent.",
      "url": "#lecture-2"
    },
    {
      "label": "L’exception dans les détails.",
      "url": "#lecture-3"
    },
    {
      "label": "Se laisser surprendre. Se sentir accompagné.",
      "url": "#lecture-4"
    }
  ],
  "page_esprit_indeora_stories": [
    {
      "id": "lecture-1",
      "image": "/south-reference-opt-942.webp",
      "imageAlt": "Le temps retrouve sa place.",
      "eyebrow": "NOTRE PHILOSOPHIE",
      "titleStart": "Le temps retrouve ",
      "titleEm": "sa place.",
      "desc1": "Nous croyons qu’un beau voyage ne se résume pas à une liste de lieux visités. Une conversation, un atelier ou un paysage peuvent laisser une empreinte plus profonde qu’une journée trop remplie.",
      "desc2": "Nous accordons les trajets, les découvertes et les pauses à votre rythme. Le programme donne un fil conducteur, sans retirer au voyage sa part de curiosité.",
      "linkText": "",
      "linkUrl": "",
      "reverse": false
    },
    {
      "id": "lecture-2",
      "image": "/artisan-reference-opt-946.webp",
      "imageAlt": "Là où les histoires commencent.",
      "eyebrow": "LES RENCONTRES",
      "titleStart": "Là où les histoires ",
      "titleEm": "commencent.",
      "desc1": "Les traditions se transmettent dans les ateliers, les maisons et les lieux de pratique. Nous cherchons des découvertes qui permettent de comprendre ce que l’on regarde.",
      "desc2": "Une rencontre n’est pas une scène que l’on impose. Elle se prépare avec les interlocuteurs locaux, en respectant leurs disponibilités et leurs habitudes.",
      "linkText": "Découvrir les savoir-faire",
      "linkUrl": "/rencontres-artisans",
      "reverse": true
    },
    {
      "id": "lecture-3",
      "image": "/jaipur-opt-960.webp",
      "imageAlt": "L’exception dans les détails.",
      "eyebrow": "LE CONFORT ET LE CARACTÈRE",
      "titleStart": "L’exception ",
      "titleEm": "dans les détails.",
      "desc1": "Un hébergement bien placé, un accueil attentif et une journée qui respire : les détails rendent l’expérience plus fluide. Le confort se choisit selon votre manière de voyager.",
      "desc2": "Nous présentons les adresses et les prestations retenues avant réservation. Une maison patrimoniale, un hôtel contemporain ou une halte au bord de l’eau racontent chacun une autre Inde.",
      "linkText": "Choisir les adresses",
      "linkUrl": "/hebergements-charme",
      "reverse": false
    },
    {
      "id": "lecture-4",
      "image": "/guide-reference-opt-942.webp",
      "imageAlt": "Se laisser surprendre. Se sentir accompagné.",
      "eyebrow": "VOTRE LIBERTÉ",
      "titleStart": "Se laisser surprendre. ",
      "titleEm": "Se sentir accompagné.",
      "desc1": "Un chauffeur privé, des guides pour les étapes choisies et une équipe francophone sur place : nous préparons l’organisation pour vous permettre de vivre le voyage sereinement.",
      "desc2": "La préparation reste une conversation. Nous discutons de vos attentes, des contraintes et des choix qui comptent pour vous avant de confirmer votre parcours.",
      "linkText": "Notre façon de créer votre voyage",
      "linkUrl": "/voyage-sur-mesure",
      "reverse": true
    }
  ],
  "page_esprit_indeora_cta": {
    "eyebrow": "VOTRE HISTOIRE RESTE À ÉCRIRE",
    "titleStart": "Une envie d’Inde ? ",
    "titleEm": "Parlons-en.",
    "desc": "Partagez vos dates, vos envies et votre façon de voyager. Nous imaginons votre parcours ensemble, en français.",
    "buttonText": "Créons votre voyage",
    "buttonUrl": "/creer-mon-voyage"
  },
  "page_esprit_indeora_why": {
    "eyebrow": "L’ATTENTION INDEORA",
    "titleStart": "Pourquoi voyager ",
    "titleEm": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "cards": [
      {
        "title": "Experts locaux",
        "desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."
      },
      {
        "title": "Voyages sur mesure",
        "desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."
      },
      {
        "title": "Guides privés",
        "desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."
      },
      {
        "title": "Assistance voyage 24h/24 et 7j/7",
        "desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
      }
    ]
  },
  "page_experiences_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbText": "Expériences en Inde — rencontres, saveurs et nature",
    "image": "/uploads/1795428378411-ChatGPT_Image_Aug_5__2026__04_10_21_PM.png",
    "imageAlt": "Les moments qui restent.",
    "eyebrow": "EXPÉRIENCES EN INDE",
    "title": "Les moments\nqui restent.",
    "desc": "Un voyage se raconte souvent à travers ses détails. Voici quelques façons de rencontrer l’Inde, à construire avec vous."
  },
  "page_experiences_postage": {
    "eyebrow": "VOYAGER AUTREMENT",
    "title": "L’Inde commence là où les itinéraires s’arrêtent.",
    "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  },
  "page_experiences_cards": [
    {
      "id": "artisans",
      "linkUrl": "/rencontres-artisans",
      "image": "/artisan-reference-opt-946.webp",
      "imageAlt": "L’Inde, de main en main.",
      "eyebrow": "Rencontres avec les artisans en Inde",
      "title": "L’Inde, de main en main.",
      "desc": "Un tissu imprimé au tampon, une pièce façonnée, un savoir-faire transmis : découvrir l’Inde en regardant ceux qui la créent.",
      "linkText": "Découvrir ce voyage"
    },
    {
      "id": "saveurs",
      "linkUrl": "/saveurs-inde",
      "image": "/artisan-reference-opt-946.webp",
      "imageAlt": "Se laisser guider par les saveurs.",
      "eyebrow": "Cuisine et découvertes en Inde",
      "title": "Se laisser guider par les saveurs.",
      "desc": "Un marché, une recette et le temps de parler de ce qui se partage à table. La cuisine devient une porte d’entrée dans une région.",
      "linkText": "Découvrir ce voyage"
    },
    {
      "id": "hebergements",
      "linkUrl": "/hebergements-charme",
      "image": "/jaipur-opt-960.webp",
      "imageAlt": "Dormir dans une histoire.",
      "eyebrow": "Hôtels de charme en Inde",
      "title": "Dormir dans une histoire.",
      "desc": "Une adresse ne se résume pas à une catégorie. Son atmosphère, son emplacement et la qualité de l’accueil comptent autant que sa décoration.",
      "linkText": "Découvrir ce voyage"
    },
    {
      "id": "chauffeur",
      "linkUrl": "/voyage-chauffeur",
      "image": "/guide-reference-opt-942.webp",
      "imageAlt": "Prendre la route autrement.",
      "eyebrow": "Voyage en Inde avec chauffeur privé",
      "title": "Prendre la route autrement.",
      "desc": "La liberté de s’arrêter, de prendre son temps et de relier les étapes avec un professionnel qui connaît le terrain.",
      "linkText": "Découvrir ce voyage"
    },
    {
      "id": "safaris",
      "linkUrl": "/safaris-inde",
      "image": "/kerala-opt-960.webp",
      "imageAlt": "Une Inde plus sauvage.",
      "eyebrow": "Safaris et voyages nature en Inde",
      "title": "Une Inde plus sauvage.",
      "desc": "Observer un paysage vivant : les animaux, les oiseaux, la lumière et les traces laissées dans la forêt.",
      "linkText": "Découvrir ce voyage"
    }
  ],
  "page_experiences_cta": {
    "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
    "title": "Et si nous en parlions ?",
    "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    "buttonText": "Créons votre voyage",
    "buttonUrl": "/creer-mon-voyage?envie=Votre%20voyage%20en%20Inde"
  },
  "page_experiences_why": {
    "eyebrow": "L’ATTENTION INDEORA",
    "titleStart": "Pourquoi voyager ",
    "titleEm": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "cards": [
      {
        "title": "Experts locaux",
        "desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."
      },
      {
        "title": "Voyages sur mesure",
        "desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."
      },
      {
        "title": "Guides privés",
        "desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."
      },
      {
        "title": "Assistance voyage 24h/24 et 7j/7",
        "desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
      }
    ]
  },
  "page_conditions_de_voyage_opening": {
    "eyebrow": "LA PRÉPARATION DE VOTRE VOYAGE",
    "title": "Un projet clair.",
    "titleItalic": "Des détails partagés.",
    "desc": "Cette page présente le déroulement de la réservation. Les conditions contractuelles propres à votre voyage vous seront communiquées avec votre proposition.",
    "image": "/uploads/1795429524548-ChatGPT_Image_Aug_5__2026__04_10_21_PM.png",
    "imageAlt": "Conditions de voyage Indeora"
  },
  "page_conditions_de_voyage_nav": {
    "title": "Dans cette page",
    "links": [
      {
        "text": "01 · Votre proposition.",
        "href": "#lecture-1"
      },
      {
        "text": "02 · Avant confirmation.",
        "href": "#lecture-2"
      },
      {
        "text": "03 · Les documents du voyage.",
        "href": "#lecture-3"
      },
      {
        "text": "Une question sur votre dossier ?",
        "href": "#lecture-4"
      }
    ]
  },
  "page_conditions_de_voyage_chapters": [
    {
      "id": "lecture-1",
      "title": "01 · Votre proposition.",
      "p1": "Nous préparons un programme et un devis sur la base de vos dates, du nombre de voyageurs et des prestations souhaitées. La proposition précise les inclusions, les exclusions et les disponibilités à confirmer.",
      "p2": "Un itinéraire affiché sur le site ne constitue pas une réservation ni une garantie de disponibilité.",
      "image": "",
      "imageAlt": ""
    },
    {
      "id": "lecture-2",
      "title": "02 · Avant confirmation.",
      "p1": "Vérifiez les noms des voyageurs, les dates, les horaires, les chambres, les repas et les prestations. Partagez vos questions et vos besoins avant de valider.",
      "p2": "Les modalités de paiement, de modification et d’annulation applicables doivent être précisées dans les documents de votre réservation. Demandez ces informations avant tout engagement.",
      "image": "",
      "imageAlt": ""
    },
    {
      "id": "lecture-3",
      "title": "03 · Les documents du voyage.",
      "p1": "Le programme confirmé, les informations pratiques et les coordonnées utiles vous sont transmis selon l’organisation du séjour. Les passeports, visas et assurances restent à vérifier pour chaque voyageur.",
      "p2": "En cas de changement de vol ou de besoin particulier, prévenez l’équipe afin d’étudier les adaptations possibles.",
      "image": "",
      "imageAlt": ""
    }
  ],
  "page_conditions_de_voyage_cta": {
    "id": "lecture-4",
    "title": "Une question sur votre dossier ?",
    "desc": "Pour obtenir les conditions de vente et les modalités applicables à votre projet, écrivez à l’équipe en précisant votre voyage.",
    "btnText": "DEMANDER LES DOCUMENTS",
    "btnUrl": "mailto:bonjour@indeoravoyages.com?subject=Conditions%20de%20vente%20de%20mon%20voyage",
    "image": "",
    "imageAlt": ""
  },
  "page_conditions_de_voyage_why": {
    "eyebrow": "L’ATTENTION INDEORA",
    "titleStart": "Pourquoi voyager",
    "titleItalic": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "cards": [
      {
        "iconClass": "why-illustration-1",
        "image": "",
        "title": "Experts locaux",
        "desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."
      },
      {
        "iconClass": "why-illustration-2",
        "image": "",
        "title": "Voyages sur mesure",
        "desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."
      },
      {
        "iconClass": "why-illustration-3",
        "image": "",
        "title": "Guides privés",
        "desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."
      },
      {
        "iconClass": "why-illustration-4",
        "image": "",
        "title": "Assistance voyage 24h/24 et 7j/7",
        "desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
      }
    ]
  },
  "page_faq_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbText": "Questions fréquentes",
    "image": "/kerala-opt-1600.webp",
    "imageAlt": "Une barque dans les backwaters du Kerala",
    "eyebrow": "VOS QUESTIONS, NOS REPÈRES",
    "title": "Partir avec\nles idées claires.",
    "desc": "Voici les premières réponses pour préparer votre projet. Pour votre situation précise, échangeons directement.",
    "caption": "PRÉPARER EN TOUTE SÉRÉNITÉ"
  },
  "page_faq_questions": [
    {
      "q": "Comment se construit mon voyage ?",
      "a": "Nous commençons par vos dates, votre durée, vos envies et votre budget. Nous préparons ensuite une proposition, puis l’ajustons avec vous."
    },
    {
      "q": "Les circuits ont-ils des départs fixes ?",
      "a": "Les itinéraires présentés sont des propositions privées et personnalisables. Les dates se choisissent avec vous, selon les disponibilités."
    },
    {
      "q": "Puis-je voyager avec des enfants ?",
      "a": "Oui. Nous adaptons les trajets, les visites et les pauses à l’âge des enfants et à vos habitudes."
    },
    {
      "q": "Faut-il un guide francophone partout ?",
      "a": "Nous pouvons prévoir un accompagnement francophone selon les étapes et la formule retenue. Le devis précisera la langue et les journées concernées."
    },
    {
      "q": "Qu’est-ce qui est inclus ?",
      "a": "Votre devis détaille les hébergements, les transports, les repas, les visites et les prestations incluses. Les exclusions sont précisées avant confirmation."
    },
    {
      "q": "Les vols internationaux sont-ils compris ?",
      "a": "Ils ne sont inclus que si votre devis le prévoit explicitement. Partagez vos horaires avant de réserver afin d’ajuster le programme."
    },
    {
      "q": "Puis-je choisir les hôtels ?",
      "a": "Nous proposons des adresses selon vos goûts et votre budget. La catégorie, le type de chambre et les disponibilités sont confirmés dans la proposition."
    },
    {
      "q": "Comment obtenir un visa ?",
      "a": "Vérifiez votre éligibilité et les règles sur le site officiel indianvisaonline.gov.in. Les conditions dépendent de la nationalité et du type de visa."
    },
    {
      "q": "Peut-on modifier le programme ?",
      "a": "Nous étudions les changements avec vous. Leur faisabilité et leur coût éventuel dépendent des prestations déjà réservées."
    },
    {
      "q": "Comment vous contacter pendant le séjour ?",
      "a": "Les coordonnées d’assistance et les informations pratiques vous sont transmises avant le départ."
    },
    {
      "q": "Les animaux seront-ils visibles en safari ?",
      "a": "Aucune observation n’est garantie. Les créneaux, les zones et les conditions de visite seront précisés selon les disponibilités."
    },
    {
      "q": "Quel budget prévoir ?",
      "a": "Il dépend des dates, du nombre de voyageurs, des hébergements et des prestations. Nous préparons un devis adapté à votre projet."
    }
  ],
  "page_faq_cta": {
    "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
    "title": "Votre histoire reste à écrire.",
    "desc": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
    "btnText": "PARLONS DE VOTRE VOYAGE",
    "btnUrl": "/creer-mon-voyage",
    "image": "",
    "imageAlt": ""
  },
  "page_faq_second": {
    "eyebrow": "POUR AFFINER VOTRE PROJET",
    "items": [
      {
        "q": "Peut-on adapter un itinéraire proposé ?",
        "a": "Oui. Durée, étapes et expériences sont discutées ensemble. Le programme et les prestations définitives figurent dans votre proposition."
      },
      {
        "q": "Peut-on voyager avec de jeunes enfants ?",
        "a": "Nous adaptons les étapes à l’âge des enfants, au rythme de la famille et aux besoins que vous nous indiquez. Les activités et configurations de chambres se confirment avant réservation."
      },
      {
        "q": "Un chauffeur parle-t-il forcément français ?",
        "a": "Non. Chauffeur et guide francophone sont des prestations distinctes. Le devis précise la langue et le rôle de chaque accompagnateur."
      },
      {
        "q": "Peut-on réserver un voyage sans guide permanent ?",
        "a": "Oui. Nous pouvons associer chauffeur, visites guidées ponctuelles et journées libres selon le parcours."
      },
      {
        "q": "Les vols internationaux sont-ils inclus ?",
        "a": "Seules les prestations expressément indiquées dans votre devis sont incluses. Nous précisons séparément le statut des vols internationaux et domestiques."
      },
      {
        "q": "Les entrées des monuments sont-elles comprises ?",
        "a": "Votre devis indique les visites et les entrées incluses. Les dépenses personnelles et les activités facultatives sont également identifiées."
      },
      {
        "q": "Comment choisir les hébergements ?",
        "a": "Nous discutons du confort, de l’atmosphère et de l’emplacement recherchés. Les établissements et catégories retenus sont présentés avant confirmation."
      },
      {
        "q": "Peut-on prévoir des nuits supplémentaires ?",
        "a": "Oui, avant ou après le circuit, sous réserve de disponibilité. Nous ajustons les transferts et les prestations concernées."
      },
      {
        "q": "Le Taj Mahal peut-il être visité tous les jours ?",
        "a": "Il est fermé aux visites touristiques le vendredi. Nous organisons l’étape à Agra en tenant compte de cette fermeture et des autres conditions d’accès."
      },
      {
        "q": "Peut-on garantir de voir un tigre ?",
        "a": "Non. Les animaux sont sauvages et leur présence ne peut être garantie. Les safaris dépendent aussi des disponibilités et des règles du parc."
      },
      {
        "q": "Comment intégrer une fête au voyage ?",
        "a": "Dites-nous la célébration qui vous attire. Nous vérifions les dates de l’année, les possibilités de visite et les hébergements, puis construisons un parcours autour."
      },
      {
        "q": "Les dates des festivals sont-elles les mêmes chaque année ?",
        "a": "De nombreuses fêtes suivent des calendriers lunaires et changent de date. Les périodes présentées sont des repères ; les dates sont vérifiées avant réservation."
      },
      {
        "q": "Peut-on voyager au Ladakh avec le même rythme qu’au Rajasthan ?",
        "a": "L’altitude demande une préparation différente et des temps d’acclimatation. Nous adaptons le parcours ; consultez un professionnel de santé pour les questions liées à votre situation."
      },
      {
        "q": "Peut-on combiner le Nord et le Sud ?",
        "a": "Oui, si la durée et les liaisons permettent un rythme agréable. Nous discutons des vols intérieurs et du nombre d’étapes avant de proposer le programme."
      },
      {
        "q": "Peut-on prévoir un séjour de yoga pour débutants ?",
        "a": "Nous recherchons une formule et des enseignants adaptés au niveau indiqué. Programme, langue des cours et prestations sont confirmés avant réservation."
      },
      {
        "q": "Un séjour ayurvédique remplace-t-il un suivi médical ?",
        "a": "Non. Les questions de santé relèvent de professionnels qualifiés. Nous ne promettons pas de résultat médical et précisons la nature du séjour proposé."
      },
      {
        "q": "Peut-on signaler une allergie alimentaire ?",
        "a": "Oui, dès le premier échange. Nous vérifions les possibilités avec les prestataires ; faites également le point avec un professionnel de santé pour votre préparation."
      },
      {
        "q": "Est-il possible de faire un voyage principalement végétarien ?",
        "a": "Indiquez-nous vos préférences. Nous les transmettons aux prestataires et discutons des repas prévus au programme."
      },
      {
        "q": "Comment connaître les temps de route ?",
        "a": "Nous vous expliquons les principales liaisons du parcours. Les durées restent indicatives et peuvent varier avec le trafic, les pauses et les conditions locales."
      },
      {
        "q": "Comment envoyer ma demande ?",
        "a": "Le formulaire prépare un e-mail dans votre messagerie. Vous le relisez et l’envoyez vous-même. Une option permet aussi de copier le message si votre messagerie ne s’ouvre pas."
      }
    ]
  },
  "page_faq_why": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title_start": "Pourquoi voyager ",
    "title_em": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "box1_title": "Experts locaux",
    "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
    "box1_image": "",
    "box2_title": "Voyages sur mesure",
    "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
    "box2_image": "",
    "box3_title": "Guides privés",
    "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
    "box3_image": "",
    "box4_title": "Assistance voyage 24h/24 et 7j/7",
    "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
    "box4_image": ""
  },
  "page_plan_du_site_hero": {
    "breadcrumbHome": "Accueil",
    "breadcrumbText": "Plan du site Indeora Voyages",
    "eyebrow": "PLAN DU SITE",
    "title": "Tous les chemins\nvers votre voyage.",
    "desc": "Destinations, itinéraires, inspirations et conseils : retrouvez chaque page Indeora.",
    "image": "",
    "imageAlt": "Plan du site Indeora"
  },
  "page_plan_du_site_links": [
    {
      "label": "Votre agence locale",
      "url": "/a-propos"
    },
    {
      "label": "Baisakhi, le Punjab en fête — voyage autour des festivals en Inde",
      "url": "/baisakhi"
    },
    {
      "label": "Bodhgaya, au temps du Bouddha — voyage autour des festivals en Inde",
      "url": "/buddha-purnima"
    },
    {
      "label": "Ahmedabad, le ciel en fête — voyage autour des festivals en Inde",
      "url": "/cerfs-volants"
    },
    {
      "label": "Conditions de voyage",
      "url": "/conditions-de-voyage"
    },
    {
      "label": "Conseils pratiques",
      "url": "/conseils-pratiques"
    },
    {
      "label": "Créer mon voyage",
      "url": "/creer-mon-voyage"
    },
    {
      "label": "Le désert se met à chanter — voyage autour des festivals en Inde",
      "url": "/desert-festival"
    },
    {
      "label": "Destinations en Inde — Rajasthan, Kerala, Ladakh et Gange",
      "url": "/destinations"
    },
    {
      "label": "Diwali, une Inde de lumière — voyage autour des festivals en Inde",
      "url": "/diwali"
    },
    {
      "label": "Kolkata, l’énergie de Durga Puja — voyage autour des festivals en Inde",
      "url": "/durga-puja"
    },
    {
      "label": "L’Esprit Indeora",
      "url": "/esprit-indeora"
    },
    {
      "label": "Expériences en Inde — rencontres, saveurs et nature",
      "url": "/experiences"
    },
    {
      "label": "Questions fréquentes",
      "url": "/faq"
    },
    {
      "label": "Du Gange au Bengale — voyage sur mesure en Inde",
      "url": "/gange-bengale"
    },
    {
      "label": "Voyage Rishikesh · Varanasi · Bengale — circuit privé sur mesure",
      "url": "/gange-spiritualite"
    },
    {
      "label": "Hôtels de charme en Inde",
      "url": "/hebergements-charme"
    },
    {
      "label": "Voyage Ladakh · Himalaya — circuit privé sur mesure",
      "url": "/himalaya-ladakh"
    },
    {
      "label": "Holi, le printemps en couleurs — voyage autour des festivals en Inde",
      "url": "/holi"
    },
    {
      "label": "Voyage Forteresses, villes peintes et routes du désert. — circuit privé sur mesure",
      "url": "/inde-du-nord"
    },
    {
      "label": "Voyage Tamil Nadu · Kerala · Karnataka — circuit privé sur mesure",
      "url": "/inde-du-sud"
    },
    {
      "label": "Indeora Voyages · Votre passage vers l’Inde",
      "url": "/"
    },
    {
      "label": "Festivals en Inde — inspirations de voyage",
      "url": "/inspirations"
    },
    {
      "label": "Le Karnataka, terres de royaumes — voyage sur mesure en Inde",
      "url": "/karnataka"
    },
    {
      "label": "Le Kerala, prendre soin autrement — voyage sur mesure en Inde",
      "url": "/kerala-bien-etre"
    },
    {
      "label": "Le Ladakh, l’essentiel — voyage sur mesure en Inde",
      "url": "/ladakh-essentiel"
    },
    {
      "label": "Vers le Ladakh, par la route — voyage sur mesure en Inde",
      "url": "/ladakh-route"
    },
    {
      "label": "Onam, le Kerala en partage — voyage autour des festivals en Inde",
      "url": "/onam"
    },
    {
      "label": "Les parfums du Sud.",
      "url": "/parfums-du-sud"
    },
    {
      "label": "Votre premier voyage en Inde",
      "url": "/premier-voyage-inde"
    },
    {
      "label": "Pushkar, le Rajasthan se rassemble — voyage autour des festivals en Inde",
      "url": "/pushkar"
    },
    {
      "label": "Quand partir en Inde ?",
      "url": "/quand-partir-inde"
    },
    {
      "label": "Le Rajasthan, à hauteur de village — voyage sur mesure en Inde",
      "url": "/rajasthan-rural"
    },
    {
      "label": "De palais en villages.",
      "url": "/rajasthan"
    },
    {
      "label": "Rencontres avec les artisans en Inde",
      "url": "/rencontres-artisans"
    },
    {
      "label": "Safaris et voyages nature en Inde",
      "url": "/safaris-inde"
    },
    {
      "label": "Cuisine et découvertes en Inde",
      "url": "/saveurs-inde"
    },
    {
      "label": "Aux sources du Gange — voyage sur mesure en Inde",
      "url": "/sources-gange"
    },
    {
      "label": "Sur les pas du Bouddha — voyage sur mesure en Inde",
      "url": "/sur-les-pas-bouddha"
    },
    {
      "label": "Le Taj Mahal & les tigres.",
      "url": "/triangle-or-tigres"
    },
    {
      "label": "Voyage en Inde avec chauffeur privé",
      "url": "/voyage-chauffeur"
    },
    {
      "label": "Voyager en Inde en famille",
      "url": "/voyage-famille-inde"
    },
    {
      "label": "Voyage sur mesure en Inde — agence locale francophone",
      "url": "/voyage-sur-mesure"
    },
    {
      "label": "Nos voyages",
      "url": "/voyages"
    },
    {
      "label": "Yoga & Ayurveda",
      "url": "/yoga-ayurveda"
    },
    {
      "label": "Le yoga au bord du Gange — voyage autour des festivals en Inde",
      "url": "/yoga-day"
    }
  ],
  "page_plan_du_site_why": {
    "eyebrow": "L’ATTENTION INDEORA",
    "title_start": "Pourquoi voyager ",
    "title_em": "avec Indeora ?",
    "linkText": "Rencontrer notre équipe →",
    "linkUrl": "/a-propos",
    "box1_title": "Experts locaux",
    "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
    "box1_image": "",
    "box2_title": "Voyages sur mesure",
    "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
    "box2_image": "",
    "box3_title": "Guides privés",
    "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
    "box3_image": "",
    "box4_title": "Assistance voyage 24h/24 et 7j/7",
    "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
    "box4_image": ""
  }
};

export async function run() {
  console.log('Seeding settings table...');
  for (const [key, value] of Object.entries(settings)) {
    const valStr = typeof value === 'object' && value !== null ? JSON.stringify(value) : value;
    await pool.execute(
      'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
      [key, valStr, valStr]
    );
  }
  console.log('Master Seeder finished successfully!');
}

run().then(() => pool.end()).catch((err) => {
  console.error('Seeder error:', err);
  pool.end();
  process.exit(1);
});
