"use client";

import { useRef, useState } from "react";

const trips = [

  {

    "href": "/rajasthan",

    "category": "north",

    "image": "/jaipur-opt-960.webp",

    "srcSet": "/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w",

    "width": "4032",

    "height": "3024",

    "eyebrow": "15 jours · Rajasthan",

    "title": "De palais en villages",

    "description": "Une première traversée des palais, lacs et villages.",

    "link": "Découvrir ce voyage"

  },

  {

    "href": "/parfums-du-sud",

    "category": "south",

    "image": "/kerala-opt-960.webp",

    "srcSet": "/kerala-opt-480.webp 480w, /kerala-opt-960.webp 960w, /kerala-opt-1600.webp 1600w",

    "width": "4032",

    "height": "2688",

    "eyebrow": "12 jours · Sud",

    "title": "Les parfums du Sud",

    "description": "Du Tamil Nadu aux backwaters.",

    "link": "Découvrir ce voyage"

  },

  {

    "href": "/triangle-or-tigres",

    "category": "north",

    "image": "/taj-opt-960.webp",

    "srcSet": "/taj-opt-480.webp 480w, /taj-opt-960.webp 960w, /taj-opt-1600.webp 1600w",

    "width": "4789",

    "height": "3172",

    "eyebrow": "9 jours · Nord",

    "title": "Le Taj Mahal & les tigres",

    "description": "Patrimoine, safari et Rajasthan rural.",

    "link": "Découvrir ce voyage"

  },

  {

    "href": "/rajasthan-rural",

    "category": "north",

    "image": "/jaipur-opt-960.webp",

    "srcSet": "/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w",

    "width": "4032",

    "height": "3024",

    "eyebrow": "18 jours suggérés",

    "title": "Le Rajasthan, à hauteur de village",

    "description": "Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.",

    "link": "Découvrir ce voyage"

  },

  {

    "href": "/karnataka",

    "category": "south",

    "image": "/artisan-reference-opt-946.webp",

    "srcSet": "/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w",

    "width": "946",

    "height": "570",

    "eyebrow": "Durée à ajuster",

    "title": "Le Karnataka, terres de royaumes",

    "description": "Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.",

    "link": "Découvrir ce voyage"

  },

  {

    "href": "/ladakh-route",

    "category": "mountain",

    "image": "/ladakh-opt-960.webp",

    "srcSet": "/ladakh-opt-480.webp 479w, /ladakh-opt-960.webp 960w, /ladakh-opt-1600.webp 1600w",

    "width": "2048",

    "height": "1149",

    "eyebrow": "Un voyage d’altitude",

    "title": "Vers le Ladakh, par la route",

    "description": "Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.",

    "link": "Découvrir ce voyage"

  },

  {

    "href": "/ladakh-essentiel",

    "category": "mountain",

    "image": "/ladakh-opt-960.webp",

    "srcSet": "/ladakh-opt-480.webp 479w, /ladakh-opt-960.webp 960w, /ladakh-opt-1600.webp 1600w",

    "width": "2048",

    "height": "1149",

    "eyebrow": "Lentement, en altitude",

    "title": "Le Ladakh, l’essentiel",

    "description": "Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.",

    "link": "Découvrir ce voyage"

  },

  {

    "href": "/sources-gange",

    "category": "culture",

    "image": "/varanasi-opt-960.webp",

    "srcSet": "/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w",

    "width": "1936",

    "height": "1288",

    "eyebrow": "Culture & spiritualité",

    "title": "Aux sources du Gange",

    "description": "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",

    "link": "Découvrir ce voyage"

  },

  {

    "href": "/gange-bengale",

    "category": "culture",

    "image": "/varanasi-opt-960.webp",

    "srcSet": "/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w",

    "width": "1936",

    "height": "1288",

    "eyebrow": "Un fil culturel",

    "title": "Du Gange au Bengale",

    "description": "Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.",

    "link": "Découvrir ce voyage"

  },

  {

    "href": "/kerala-bien-etre",

    "category": "south",

    "image": "/kerala-opt-960.webp",

    "srcSet": "/kerala-opt-480.webp 480w, /kerala-opt-960.webp 960w, /kerala-opt-1600.webp 1600w",

    "width": "4032",

    "height": "2688",

    "eyebrow": "Nature & bien-être",

    "title": "Le Kerala, prendre soin autrement",

    "description": "Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer.",

    "link": "Découvrir ce voyage"

  },

  {

    "href": "/sur-les-pas-bouddha",

    "category": "culture",

    "image": "/varanasi-opt-960.webp",

    "srcSet": "/varanasi-opt-480.webp 479w, /varanasi-opt-960.webp 960w, /varanasi-opt-1600.webp 1599w",

    "width": "1936",

    "height": "1288",

    "eyebrow": "Patrimoine & contemplation",

    "title": "Sur les pas du Bouddha",

    "description": "Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.",

    "link": "Découvrir ce voyage"

  }

];

const categories = [

  { key: "all", label: "Tous les voyages" },

  { key: "north", label: "Nord & Rajasthan" },

  { key: "south", label: "Inde du Sud" },

  { key: "mountain", label: "Himalaya" },

  { key: "culture", label: "Gange & cultures" },

];

const DEFAULT_HERO = {
  image: '/jaipur-opt-1600.webp',
  imageAlt: 'Le Hawa Mahal, façade du palais des Vents à Jaipur',
  srcSet: '/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w',
  breadcrumbHome: 'Accueil',
  breadcrumbCurrent: 'Nos voyages',
  eyebrow: 'LA COLLECTION INDEORA',
  title: 'Des voyages.',
  titleItalic: 'Votre façon de les vivre.',
  description: 'Nos itinéraires sont des points de départ. Nous pouvons ajuster la durée, les étapes, les hébergements et les expériences.',
  caption: 'JAIPUR · RAJASTHAN'
};

const DEFAULT_INTRO = {
  title: 'Tout commence par votre rythme.',
  desc1:
    'Préférez-vous approfondir une région ou relier plusieurs univers ? Aimez-vous les visites guidées, les journées libres ou un mélange des deux ? Nous cherchons avec vous le bon équilibre.',
  desc2:
    'Les durées proposées ne constituent pas des départs fixes. Le programme final et les prestations seront précisés dans votre devis personnalisé.'
};

const DEFAULT_SHOWCASE = {
  filterCaption: 'Nos voyages personnalisés pour vous',
  eyebrow: 'L’INDE, À VOTRE RYTHME',
  title: 'Une collection.\nMille façons de voyager.',
  description: 'Choisissez un itinéraire, puis imaginons ensemble la façon de le vivre.'
};

const DEFAULT_REGIONS = {
  northTitle: 'Nord & Rajasthan',
  northDesc: 'Forteresses, cités royales et villages intemporels, un Rajasthan aux multiples visages.',
  southTitle: 'Inde du Sud',
  southDesc: 'Temples millénaires, paysages luxuriants et art de vivre, une Inde tout en douceur.',
  mountainTitle: 'Himalaya & Ladakh',
  mountainDesc: 'Grands espaces, monastères et lacs d’altitude, une autre idée du temps.',
  cultureTitle: 'Gange & cultures',
  cultureDesc: 'Villes sacrées, traditions vivantes et rencontres inspirantes, au fil du fleuve.'
};

const DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Votre histoire reste à écrire.',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  buttonText: 'PARLONS DE VOTRE VOYAGE',
  buttonLink: '/creer-mon-voyage'
};

const DEFAULT_WHY = {
  eyebrow: 'L’ATTENTION INDEORA',
  title: 'Pourquoi voyager ',
  titleHighlight: 'avec Indeora ?',
  linkText: 'Rencontrer notre équipe →',
  linkUrl: '/a-propos',
  cards: [
    {
      title: 'Experts locaux',
      description: 'Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.',
      icon: '/why-icon-local.svg',
      illustrationClass: 'why-illustration-1'
    },
    {
      title: 'Voyages sur mesure',
      description: 'Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.',
      icon: '/why-icon-tailored.svg',
      illustrationClass: 'why-illustration-2'
    },
    {
      title: 'Guides privés',
      description: 'Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.',
      icon: '/why-icon-guides.svg',
      illustrationClass: 'why-illustration-3'
    },
    {
      title: 'Assistance voyage 24h/24 et 7j/7',
      description: 'Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.',
      icon: '/why-icon-assistance.svg',
      illustrationClass: 'why-illustration-4'
    }
  ]
};

// Generated from the approved published page. Edit the React markup here.

export default function PageContent({
  heroData,
  heroThemeData,
  introData,
  introThemeData,
  showcaseData,
  showcaseThemeData,
  regionsData,
  regionsThemeData,
  ctaData,
  ctaThemeData,
  whyData,
  whyThemeData
}) {
  const hero = { ...DEFAULT_HERO, ...(heroData || {}) };
  const intro = { ...DEFAULT_INTRO, ...(introData || {}) };
  const showcase = { ...DEFAULT_SHOWCASE, ...(showcaseData || {}) };
  const regions = { ...DEFAULT_REGIONS, ...(regionsData || {}) };
  const cta = { ...DEFAULT_CTA, ...(ctaData || {}) };
  const why = { ...DEFAULT_WHY, ...(whyData || {}) };
  const whyCards = (why.cards && Array.isArray(why.cards) && why.cards.length > 0)
    ? why.cards
    : DEFAULT_WHY.cards;

  const carouselTrips = (showcaseData?.trips && Array.isArray(showcaseData.trips) && showcaseData.trips.length > 0)
    ? showcaseData.trips
    : (regionsData?.trips && Array.isArray(regionsData.trips) && regionsData.trips.length > 0)
      ? regionsData.trips
      : trips;

  const regionalTrips = (regionsData?.trips && Array.isArray(regionsData.trips) && regionsData.trips.length > 0)
    ? regionsData.trips
    : (showcaseData?.trips && Array.isArray(showcaseData.trips) && showcaseData.trips.length > 0)
      ? showcaseData.trips
      : trips;

  const allTrips = carouselTrips;

  const [category, setCategory] = useState("all");

  const [position, setPosition] = useState(1);

  const [atEnd, setAtEnd] = useState(false);

  const track = useRef(null);

  const visibleTrips = allTrips.filter((trip) => category === "all" || trip.category === category);

  function updatePosition() {

    const element = track.current;

    if (!element) return;

    const card = element.querySelector(".iv-trip");

    const step = (card?.offsetWidth ?? 292) + 18;

    setPosition(Math.min(visibleTrips.length, Math.round(element.scrollLeft / step) + 1));

    setAtEnd(element.scrollLeft >= element.scrollWidth - element.clientWidth - 2);

  }

  function move(direction) {

    const element = track.current;

    if (!element) return;

    const card = element.querySelector(".iv-trip");

    element.scrollBy({ left: direction * ((card?.offsetWidth ?? 292) + 18) * 5, behavior: "smooth" });

  }

  function selectCategory(key) {

    setCategory(key);

    setPosition(1);

    setAtEnd(false);

    if (track.current) track.current.scrollLeft = 0;

  }



  return (

    <>



      <main id="main-content">

        <section
          className="page-hero"
          style={heroThemeData?.section ? {
            ...(heroThemeData.section.backgroundColor ? { backgroundColor: heroThemeData.section.backgroundColor } : {}),
            ...(heroThemeData.section.margin ? { margin: heroThemeData.section.margin } : {}),
            ...(heroThemeData.section.padding ? { padding: heroThemeData.section.padding } : {}),
            ...(heroThemeData.section.border ? { border: heroThemeData.section.border } : {}),
            ...(heroThemeData.section.borderRadius ? { borderRadius: heroThemeData.section.borderRadius } : {}),
            ...(heroThemeData.section.width ? { width: heroThemeData.section.width } : {}),
            ...(heroThemeData.section.height ? { height: heroThemeData.section.height } : {})
          } : undefined}
        >

          <nav
            className="hero-breadcrumbs"
            aria-label="Fil d’Ariane"
            style={heroThemeData?.breadcrumbs ? {
              ...(heroThemeData.breadcrumbs.color ? { color: heroThemeData.breadcrumbs.color } : {}),
              ...(heroThemeData.breadcrumbs.backgroundColor ? { backgroundColor: heroThemeData.breadcrumbs.backgroundColor } : {}),
              ...(heroThemeData.breadcrumbs.fontSize ? { fontSize: heroThemeData.breadcrumbs.fontSize } : {}),
              ...(heroThemeData.breadcrumbs.fontWeight ? { fontWeight: heroThemeData.breadcrumbs.fontWeight } : {}),
              ...(heroThemeData.breadcrumbs.fontFamily ? { fontFamily: heroThemeData.breadcrumbs.fontFamily } : {}),
              ...(heroThemeData.breadcrumbs.letterSpacing ? { letterSpacing: heroThemeData.breadcrumbs.letterSpacing } : {}),
              ...(heroThemeData.breadcrumbs.lineHeight ? { lineHeight: heroThemeData.breadcrumbs.lineHeight } : {}),
              ...(heroThemeData.breadcrumbs.margin ? { margin: heroThemeData.breadcrumbs.margin } : {}),
              ...(heroThemeData.breadcrumbs.padding ? { padding: heroThemeData.breadcrumbs.padding } : {})
            } : undefined}
          >

            <a href="/">

              {hero.breadcrumbHome || 'Accueil'}

            </a>

            <span>

              /

            </span>

            <span>

              {hero.breadcrumbCurrent || 'Nos voyages'}

            </span>

          </nav>

          <img
            src={hero.image || '/jaipur-opt-1600.webp'}
            alt={hero.imageAlt || 'Le Hawa Mahal, façade du palais des Vents à Jaipur'}
            width="4032"
            height="3024"
            decoding="async"
            fetchPriority="high"
            srcSet={`${hero.image || '/jaipur-opt-1600.webp'} 1600w`}
            sizes="100vw"
            style={heroThemeData?.image ? {
              ...(heroThemeData.image.objectFit ? { objectFit: heroThemeData.image.objectFit } : {}),
              ...(heroThemeData.image.objectPosition ? { objectPosition: heroThemeData.image.objectPosition } : {}),
              ...(heroThemeData.image.width ? { width: heroThemeData.image.width } : {}),
              ...(heroThemeData.image.height ? { height: heroThemeData.image.height } : {}),
              ...(heroThemeData.image.borderRadius ? { borderRadius: heroThemeData.image.borderRadius } : {}),
              ...(heroThemeData.image.margin ? { margin: heroThemeData.image.margin } : {}),
              ...(heroThemeData.image.padding ? { padding: heroThemeData.image.padding } : {})
            } : undefined}
          />

          <div
            className="hero-page-copy"
            style={heroThemeData?.content ? {
              ...(heroThemeData.content.backgroundColor ? { backgroundColor: heroThemeData.content.backgroundColor } : {}),
              ...(heroThemeData.content.margin ? { margin: heroThemeData.content.margin } : {}),
              ...(heroThemeData.content.padding ? { padding: heroThemeData.content.padding } : {}),
              ...(heroThemeData.content.width ? { width: heroThemeData.content.width } : {}),
              ...(heroThemeData.content.maxWidth ? { maxWidth: heroThemeData.content.maxWidth } : {})
            } : undefined}
          >

            {hero.eyebrow && (
              <p
                className="eyebrow"
                style={heroThemeData?.eyebrow ? {
                  ...(heroThemeData.eyebrow.color ? { color: heroThemeData.eyebrow.color } : {}),
                  ...(heroThemeData.eyebrow.backgroundColor ? { backgroundColor: heroThemeData.eyebrow.backgroundColor } : {}),
                  ...(heroThemeData.eyebrow.fontSize ? { fontSize: heroThemeData.eyebrow.fontSize } : {}),
                  ...(heroThemeData.eyebrow.fontWeight ? { fontWeight: heroThemeData.eyebrow.fontWeight } : {}),
                  ...(heroThemeData.eyebrow.fontFamily ? { fontFamily: heroThemeData.eyebrow.fontFamily } : {}),
                  ...(heroThemeData.eyebrow.textAlign ? { textAlign: heroThemeData.eyebrow.textAlign } : {}),
                  ...(heroThemeData.eyebrow.textTransform ? { textTransform: heroThemeData.eyebrow.textTransform } : {}),
                  ...(heroThemeData.eyebrow.letterSpacing ? { letterSpacing: heroThemeData.eyebrow.letterSpacing } : {}),
                  ...(heroThemeData.eyebrow.lineHeight ? { lineHeight: heroThemeData.eyebrow.lineHeight } : {}),
                  ...(heroThemeData.eyebrow.margin ? { margin: heroThemeData.eyebrow.margin } : {}),
                  ...(heroThemeData.eyebrow.padding ? { padding: heroThemeData.eyebrow.padding } : {})
                } : undefined}
              >
                {hero.eyebrow}
              </p>
            )}

            <h1
              style={heroThemeData?.title ? {
                ...(heroThemeData.title.color ? { color: heroThemeData.title.color } : {}),
                ...(heroThemeData.title.backgroundColor ? { backgroundColor: heroThemeData.title.backgroundColor } : {}),
                ...(heroThemeData.title.fontSize ? { fontSize: heroThemeData.title.fontSize } : {}),
                ...(heroThemeData.title.fontWeight ? { fontWeight: heroThemeData.title.fontWeight } : {}),
                ...(heroThemeData.title.fontFamily ? { fontFamily: heroThemeData.title.fontFamily } : {}),
                ...(heroThemeData.title.textAlign ? { textAlign: heroThemeData.title.textAlign } : {}),
                ...(heroThemeData.title.textTransform ? { textTransform: heroThemeData.title.textTransform } : {}),
                ...(heroThemeData.title.letterSpacing ? { letterSpacing: heroThemeData.title.letterSpacing } : {}),
                ...(heroThemeData.title.lineHeight ? { lineHeight: heroThemeData.title.lineHeight } : {}),
                ...(heroThemeData.title.margin ? { margin: heroThemeData.title.margin } : {}),
                ...(heroThemeData.title.padding ? { padding: heroThemeData.title.padding } : {})
              } : undefined}
            >
              {(() => {
                if (hero.titleItalic) {
                  return (
                    <>
                      {hero.title || 'Des voyages.'}
                      <br />
                      <em
                        style={heroThemeData?.titleItalic ? {
                          ...(heroThemeData.titleItalic.color ? { color: heroThemeData.titleItalic.color } : {}),
                          ...(heroThemeData.titleItalic.fontSize ? { fontSize: heroThemeData.titleItalic.fontSize } : {}),
                          ...(heroThemeData.titleItalic.fontFamily ? { fontFamily: heroThemeData.titleItalic.fontFamily } : {}),
                          ...(heroThemeData.titleItalic.fontWeight ? { fontWeight: heroThemeData.titleItalic.fontWeight } : {})
                        } : undefined}
                      >
                        {hero.titleItalic}
                      </em>
                    </>
                  );
                }
                const lines = (hero.title || 'Des voyages.').split('\n');
                if (lines.length > 1) {
                  return (
                    <>
                      {lines[0]}
                      <br />
                      <em
                        style={heroThemeData?.titleItalic ? {
                          ...(heroThemeData.titleItalic.color ? { color: heroThemeData.titleItalic.color } : {}),
                          ...(heroThemeData.titleItalic.fontSize ? { fontSize: heroThemeData.titleItalic.fontSize } : {}),
                          ...(heroThemeData.titleItalic.fontFamily ? { fontFamily: heroThemeData.titleItalic.fontFamily } : {}),
                          ...(heroThemeData.titleItalic.fontWeight ? { fontWeight: heroThemeData.titleItalic.fontWeight } : {})
                        } : undefined}
                      >
                        {lines.slice(1).join(' ')}
                      </em>
                    </>
                  );
                }
                return hero.title || 'Des voyages.';
              })()}
            </h1>

            {hero.description && (
              <p
                style={heroThemeData?.desc ? {
                  ...(heroThemeData.desc.color ? { color: heroThemeData.desc.color } : {}),
                  ...(heroThemeData.desc.backgroundColor ? { backgroundColor: heroThemeData.desc.backgroundColor } : {}),
                  ...(heroThemeData.desc.fontSize ? { fontSize: heroThemeData.desc.fontSize } : {}),
                  ...(heroThemeData.desc.fontWeight ? { fontWeight: heroThemeData.desc.fontWeight } : {}),
                  ...(heroThemeData.desc.fontFamily ? { fontFamily: heroThemeData.desc.fontFamily } : {}),
                  ...(heroThemeData.desc.textAlign ? { textAlign: heroThemeData.desc.textAlign } : {}),
                  ...(heroThemeData.desc.textTransform ? { textTransform: heroThemeData.desc.textTransform } : {}),
                  ...(heroThemeData.desc.letterSpacing ? { letterSpacing: heroThemeData.desc.letterSpacing } : {}),
                  ...(heroThemeData.desc.lineHeight ? { lineHeight: heroThemeData.desc.lineHeight } : {}),
                  ...(heroThemeData.desc.margin ? { margin: heroThemeData.desc.margin } : {}),
                  ...(heroThemeData.desc.padding ? { padding: heroThemeData.desc.padding } : {})
                } : undefined}
              >
                {hero.description}
              </p>
            )}

          </div>

          {hero.caption && (
            <figcaption
              className="page-hero-caption"
              style={heroThemeData?.caption ? {
                ...(heroThemeData.caption.color ? { color: heroThemeData.caption.color } : {}),
                ...(heroThemeData.caption.backgroundColor ? { backgroundColor: heroThemeData.caption.backgroundColor } : {}),
                ...(heroThemeData.caption.fontSize ? { fontSize: heroThemeData.caption.fontSize } : {}),
                ...(heroThemeData.caption.fontWeight ? { fontWeight: heroThemeData.caption.fontWeight } : {}),
                ...(heroThemeData.caption.fontFamily ? { fontFamily: heroThemeData.caption.fontFamily } : {}),
                ...(heroThemeData.caption.letterSpacing ? { letterSpacing: heroThemeData.caption.letterSpacing } : {}),
                ...(heroThemeData.caption.margin ? { margin: heroThemeData.caption.margin } : {}),
                ...(heroThemeData.caption.padding ? { padding: heroThemeData.caption.padding } : {})
              } : undefined}
            >
              {hero.caption}
            </figcaption>
          )}


        </section>

        <section
          className="section"
          id="lecture-1"
          style={introThemeData?.section ? {
            ...(introThemeData.section.backgroundColor ? { backgroundColor: introThemeData.section.backgroundColor } : {}),
            ...(introThemeData.section.margin ? { margin: introThemeData.section.margin } : {}),
            ...(introThemeData.section.padding ? { padding: introThemeData.section.padding } : {}),
            ...(introThemeData.section.border ? { border: introThemeData.section.border } : {}),
            ...(introThemeData.section.borderRadius ? { borderRadius: introThemeData.section.borderRadius } : {}),
            ...(introThemeData.section.width ? { width: introThemeData.section.width } : {})
          } : undefined}
        >

          <div
            className="collection-intro"
            style={{
              textAlign: introThemeData?.content?.textAlign || 'center',
              maxWidth: introThemeData?.content?.maxWidth || '800px',
              margin: introThemeData?.content?.margin || '0 auto',
              ...(introThemeData?.content?.padding ? { padding: introThemeData.content.padding } : {}),
              ...(introThemeData?.content?.backgroundColor ? { backgroundColor: introThemeData.content.backgroundColor } : {})
            }}
          >

            <h2
              style={{
                fontFamily: introThemeData?.title?.fontFamily || "'Playfair Display', serif",
                fontSize: introThemeData?.title?.fontSize || '32px',
                color: introThemeData?.title?.color || '#193e35',
                marginBottom: introThemeData?.title?.margin || '20px',
                fontWeight: introThemeData?.title?.fontWeight || '400',
                ...(introThemeData?.title?.backgroundColor ? { backgroundColor: introThemeData.title.backgroundColor } : {}),
                ...(introThemeData?.title?.padding ? { padding: introThemeData.title.padding } : {}),
                ...(introThemeData?.title?.letterSpacing ? { letterSpacing: introThemeData.title.letterSpacing } : {}),
                ...(introThemeData?.title?.lineHeight ? { lineHeight: introThemeData.title.lineHeight } : {}),
                ...(introThemeData?.title?.textAlign ? { textAlign: introThemeData.title.textAlign } : {})
              }}
            >
              {intro.title || 'Tout commence par votre rythme.'}
            </h2>

            <div
              style={{
                color: introThemeData?.desc?.color || '#555d55',
                fontSize: introThemeData?.desc?.fontSize || '16px',
                lineHeight: introThemeData?.desc?.lineHeight || '1.8',
                fontFamily: introThemeData?.desc?.fontFamily || '',
                textAlign: introThemeData?.desc?.textAlign || undefined,
                ...(introThemeData?.desc?.backgroundColor ? { backgroundColor: introThemeData.desc.backgroundColor } : {}),
                ...(introThemeData?.desc?.fontWeight ? { fontWeight: introThemeData.desc.fontWeight } : {}),
                ...(introThemeData?.desc?.letterSpacing ? { letterSpacing: introThemeData.desc.letterSpacing } : {}),
                ...(introThemeData?.desc?.margin ? { margin: introThemeData.desc.margin } : {}),
                ...(introThemeData?.desc?.padding ? { padding: introThemeData.desc.padding } : {})
              }}
            >

              {intro.desc1 && (
                <p style={{ marginBottom: '15px' }}>
                  {intro.desc1}
                </p>
              )}

              {intro.desc2 && (
                <p>
                  {intro.desc2}
                </p>
              )}

            </div>

          </div>

        </section>

        <section
          className="iv-collection"
          aria-label="La collection Indeora"
          style={showcaseThemeData?.section ? {
            ...(showcaseThemeData.section.backgroundColor ? { backgroundColor: showcaseThemeData.section.backgroundColor } : {}),
            ...(showcaseThemeData.section.margin ? { margin: showcaseThemeData.section.margin } : {}),
            ...(showcaseThemeData.section.padding ? { padding: showcaseThemeData.section.padding } : {}),
            ...(showcaseThemeData.section.border ? { border: showcaseThemeData.section.border } : {}),
            ...(showcaseThemeData.section.borderRadius ? { borderRadius: showcaseThemeData.section.borderRadius } : {})
          } : undefined}
        >

          <div
            className="iv-filter-bar"
            style={showcaseThemeData?.filterBar ? {
              ...(showcaseThemeData.filterBar.backgroundColor ? { backgroundColor: showcaseThemeData.filterBar.backgroundColor } : {}),
              ...(showcaseThemeData.filterBar.borderBottom ? { borderBottom: showcaseThemeData.filterBar.borderBottom } : {}),
              ...(showcaseThemeData.filterBar.margin ? { margin: showcaseThemeData.filterBar.margin } : {}),
              ...(showcaseThemeData.filterBar.padding ? { padding: showcaseThemeData.filterBar.padding } : {})
            } : undefined}
          >

            <nav className="iv-filters" aria-label="Filtrer les voyages">

              {categories.map((item) => (

                <button key={item.key} type="button" aria-pressed={category === item.key} onClick={() => selectCategory(item.key)}>

                  {item.label}

                </button>

              ))}

            </nav>

            <p
              className="iv-filter-caption"
              role="status"
              style={showcaseThemeData?.filterCaption ? {
                ...(showcaseThemeData.filterCaption.color ? { color: showcaseThemeData.filterCaption.color } : {}),
                ...(showcaseThemeData.filterCaption.fontSize ? { fontSize: showcaseThemeData.filterCaption.fontSize } : {}),
                ...(showcaseThemeData.filterCaption.fontWeight ? { fontWeight: showcaseThemeData.filterCaption.fontWeight } : {}),
                ...(showcaseThemeData.filterCaption.letterSpacing ? { letterSpacing: showcaseThemeData.filterCaption.letterSpacing } : {}),
                ...(showcaseThemeData.filterCaption.textAlign ? { textAlign: showcaseThemeData.filterCaption.textAlign } : {})
              } : undefined}
            >
              {showcase.filterCaption || 'Nos voyages personnalisés pour vous'}
            </p>

          </div>

          <div className="iv-gallery">

            <div className="iv-gallery-intro">

              <p
                className="iv-intro-eyebrow"
                style={showcaseThemeData?.eyebrow ? {
                  ...(showcaseThemeData.eyebrow.color ? { color: showcaseThemeData.eyebrow.color } : {}),
                  ...(showcaseThemeData.eyebrow.fontSize ? { fontSize: showcaseThemeData.eyebrow.fontSize } : {}),
                  ...(showcaseThemeData.eyebrow.fontWeight ? { fontWeight: showcaseThemeData.eyebrow.fontWeight } : {}),
                  ...(showcaseThemeData.eyebrow.fontFamily ? { fontFamily: showcaseThemeData.eyebrow.fontFamily } : {}),
                  ...(showcaseThemeData.eyebrow.letterSpacing ? { letterSpacing: showcaseThemeData.eyebrow.letterSpacing } : {}),
                  ...(showcaseThemeData.eyebrow.textTransform ? { textTransform: showcaseThemeData.eyebrow.textTransform } : {})
                } : undefined}
              >
                {showcase.eyebrow || 'L’INDE, À VOTRE RYTHME'}
              </p>

              <h2
                style={showcaseThemeData?.title ? {
                  ...(showcaseThemeData.title.color ? { color: showcaseThemeData.title.color } : {}),
                  ...(showcaseThemeData.title.fontSize ? { fontSize: showcaseThemeData.title.fontSize } : {}),
                  ...(showcaseThemeData.title.fontWeight ? { fontWeight: showcaseThemeData.title.fontWeight } : {}),
                  ...(showcaseThemeData.title.fontFamily ? { fontFamily: showcaseThemeData.title.fontFamily } : {}),
                  ...(showcaseThemeData.title.letterSpacing ? { letterSpacing: showcaseThemeData.title.letterSpacing } : {}),
                  ...(showcaseThemeData.title.lineHeight ? { lineHeight: showcaseThemeData.title.lineHeight } : {})
                } : undefined}
              >
                {(() => {
                  const parts = (showcase.title || 'Une collection.\nMille façons de voyager.').split('\n');
                  if (parts.length > 1) {
                    return (
                      <>
                        {parts[0]}
                        <br />
                        <em
                          style={showcaseThemeData?.titleItalic ? {
                            ...(showcaseThemeData.titleItalic.color ? { color: showcaseThemeData.titleItalic.color } : {}),
                            ...(showcaseThemeData.titleItalic.fontWeight ? { fontWeight: showcaseThemeData.titleItalic.fontWeight } : {}),
                            ...(showcaseThemeData.titleItalic.fontStyle ? { fontStyle: showcaseThemeData.titleItalic.fontStyle } : {})
                          } : undefined}
                        >
                          {parts.slice(1).join(' ')}
                        </em>
                      </>
                    );
                  }
                  return showcase.title;
                })()}
              </h2>

              <p
                className="iv-intro-description"
                style={showcaseThemeData?.desc ? {
                  ...(showcaseThemeData.desc.color ? { color: showcaseThemeData.desc.color } : {}),
                  ...(showcaseThemeData.desc.fontSize ? { fontSize: showcaseThemeData.desc.fontSize } : {}),
                  ...(showcaseThemeData.desc.lineHeight ? { lineHeight: showcaseThemeData.desc.lineHeight } : {}),
                  ...(showcaseThemeData.desc.fontFamily ? { fontFamily: showcaseThemeData.desc.fontFamily } : {}),
                  ...(showcaseThemeData.desc.letterSpacing ? { letterSpacing: showcaseThemeData.desc.letterSpacing } : {})
                } : undefined}
              >
                {showcase.description || 'Choisissez un itinéraire, puis imaginons ensemble la façon de le vivre.'}
              </p>

              <div className="iv-arrows">

                <button type="button" aria-label="Voyages précédents" disabled={position === 1} onClick={() => move(-1)}>←</button>

                <button type="button" aria-label="Voyages suivants" disabled={atEnd || visibleTrips.length < 2} onClick={() => move(1)}>→</button>

              </div>

              <p className="iv-counter" aria-live="polite">{String(position).padStart(2, "0")} / {String(visibleTrips.length).padStart(2, "0")}</p>

            </div>

            <div className="iv-track" ref={track} onScroll={updatePosition} tabIndex={0} aria-label="Voyages à découvrir">

              {visibleTrips.map((trip) => (

                <a
                  className="iv-trip"
                  key={trip.href}
                  href={trip.href}
                  style={showcaseThemeData?.card ? {
                    ...(showcaseThemeData.card.backgroundColor ? { backgroundColor: showcaseThemeData.card.backgroundColor } : {}),
                    ...(showcaseThemeData.card.borderRadius ? { borderRadius: showcaseThemeData.card.borderRadius } : {}),
                    ...(showcaseThemeData.card.border ? { border: showcaseThemeData.card.border } : {}),
                    ...(showcaseThemeData.card.boxShadow ? { boxShadow: showcaseThemeData.card.boxShadow } : {}),
                    ...(showcaseThemeData.card.margin ? { margin: showcaseThemeData.card.margin } : {}),
                    ...(showcaseThemeData.card.padding ? { padding: showcaseThemeData.card.padding } : {})
                  } : undefined}
                >

                  <img src={trip.image} srcSet={`${trip.image} 960w`} sizes="(max-width: 700px) 78vw, 292px" alt={trip.title} width={trip.width || "4032"} height={trip.height || "3024"} loading="lazy" decoding="async" />

                  <span className="iv-trip-hover" aria-hidden="true">↗</span>

                  <div className="iv-trip-copy">

                    <p
                      className="iv-trip-eyebrow"
                      style={showcaseThemeData?.cardEyebrow ? {
                        ...(showcaseThemeData.cardEyebrow.color ? { color: showcaseThemeData.cardEyebrow.color } : {}),
                        ...(showcaseThemeData.cardEyebrow.fontSize ? { fontSize: showcaseThemeData.cardEyebrow.fontSize } : {}),
                        ...(showcaseThemeData.cardEyebrow.fontWeight ? { fontWeight: showcaseThemeData.cardEyebrow.fontWeight } : {}),
                        ...(showcaseThemeData.cardEyebrow.letterSpacing ? { letterSpacing: showcaseThemeData.cardEyebrow.letterSpacing } : {}),
                        ...(showcaseThemeData.cardEyebrow.textTransform ? { textTransform: showcaseThemeData.cardEyebrow.textTransform } : {})
                      } : undefined}
                    >
                      {trip.eyebrow}
                    </p>

                    <h3
                      style={showcaseThemeData?.cardTitle ? {
                        ...(showcaseThemeData.cardTitle.color ? { color: showcaseThemeData.cardTitle.color } : {}),
                        ...(showcaseThemeData.cardTitle.fontSize ? { fontSize: showcaseThemeData.cardTitle.fontSize } : {}),
                        ...(showcaseThemeData.cardTitle.fontFamily ? { fontFamily: showcaseThemeData.cardTitle.fontFamily } : {}),
                        ...(showcaseThemeData.cardTitle.fontWeight ? { fontWeight: showcaseThemeData.cardTitle.fontWeight } : {}),
                        ...(showcaseThemeData.cardTitle.letterSpacing ? { letterSpacing: showcaseThemeData.cardTitle.letterSpacing } : {}),
                        ...(showcaseThemeData.cardTitle.lineHeight ? { lineHeight: showcaseThemeData.cardTitle.lineHeight } : {})
                      } : undefined}
                    >
                      {trip.title}
                    </h3>

                    <p
                      className="iv-trip-description"
                      style={showcaseThemeData?.cardDesc ? {
                        ...(showcaseThemeData.cardDesc.color ? { color: showcaseThemeData.cardDesc.color } : {}),
                        ...(showcaseThemeData.cardDesc.fontSize ? { fontSize: showcaseThemeData.cardDesc.fontSize } : {}),
                        ...(showcaseThemeData.cardDesc.lineHeight ? { lineHeight: showcaseThemeData.cardDesc.lineHeight } : {}),
                        ...(showcaseThemeData.cardDesc.fontWeight ? { fontWeight: showcaseThemeData.cardDesc.fontWeight } : {})
                      } : undefined}
                    >
                      {trip.description}
                    </p>

                    <span
                      className="iv-trip-link"
                      style={showcaseThemeData?.cardLink ? {
                        ...(showcaseThemeData.cardLink.color ? { color: showcaseThemeData.cardLink.color } : {}),
                        ...(showcaseThemeData.cardLink.fontSize ? { fontSize: showcaseThemeData.cardLink.fontSize } : {}),
                        ...(showcaseThemeData.cardLink.letterSpacing ? { letterSpacing: showcaseThemeData.cardLink.letterSpacing } : {}),
                        ...(showcaseThemeData.cardLink.textTransform ? { textTransform: showcaseThemeData.cardLink.textTransform } : {})
                      } : undefined}
                    >
                      {trip.link}
                    </span>

                  </div>

                </a>

              ))}

            </div>

          </div>

          <style>{collectionStyles}</style>

        </section>

        {(() => {
          const northTheme = regionsThemeData?.north || {};
          const northTrips = regionalTrips.filter((trip) => trip.category === "north");

          return (
            <section
              className="iv-north"
              aria-labelledby="iv-north-title"
              style={{
                ...(regionsThemeData?.section ? {
                  ...(regionsThemeData.section.backgroundColor ? { backgroundColor: regionsThemeData.section.backgroundColor } : {}),
                  ...(regionsThemeData.section.margin ? { margin: regionsThemeData.section.margin } : {}),
                  ...(regionsThemeData.section.padding ? { padding: regionsThemeData.section.padding } : {})
                } : {}),
                ...(northTheme.section ? {
                  ...(northTheme.section.backgroundColor ? { backgroundColor: northTheme.section.backgroundColor } : {}),
                  ...(northTheme.section.color ? { color: northTheme.section.color } : {}),
                  ...(northTheme.section.padding ? { padding: northTheme.section.padding } : {}),
                  ...(northTheme.section.margin ? { margin: northTheme.section.margin } : {}),
                  ...(northTheme.section.width ? { width: northTheme.section.width } : {})
                } : {})
              }}
            >
              <div className="iv-north-heading">
                <h2
                  id="iv-north-title"
                  style={{
                    ...(regionsThemeData?.title ? {
                      ...(regionsThemeData.title.color ? { color: regionsThemeData.title.color } : {}),
                      ...(regionsThemeData.title.fontSize ? { fontSize: regionsThemeData.title.fontSize } : {}),
                      ...(regionsThemeData.title.fontFamily ? { fontFamily: regionsThemeData.title.fontFamily } : {})
                    } : {}),
                    ...(northTheme.heading ? {
                      ...(northTheme.heading.color ? { color: northTheme.heading.color } : {}),
                      ...(northTheme.heading.fontSize ? { fontSize: northTheme.heading.fontSize } : {}),
                      ...(northTheme.heading.fontFamily ? { fontFamily: northTheme.heading.fontFamily } : {}),
                      ...(northTheme.heading.fontWeight ? { fontWeight: northTheme.heading.fontWeight } : {}),
                      ...(northTheme.heading.lineHeight ? { lineHeight: northTheme.heading.lineHeight } : {}),
                      ...(northTheme.heading.letterSpacing ? { letterSpacing: northTheme.heading.letterSpacing } : {}),
                      ...(northTheme.heading.textAlign ? { textAlign: northTheme.heading.textAlign } : {}),
                      ...(northTheme.heading.margin ? { margin: northTheme.heading.margin } : {})
                    } : {})
                  }}
                >
                  {regions.northTitle || 'Nord & Rajasthan'}
                </h2>
                <p
                  style={{
                    ...(regionsThemeData?.desc ? {
                      ...(regionsThemeData.desc.color ? { color: regionsThemeData.desc.color } : {}),
                      ...(regionsThemeData.desc.fontSize ? { fontSize: regionsThemeData.desc.fontSize } : {})
                    } : {}),
                    ...(northTheme.description ? {
                      ...(northTheme.description.color ? { color: northTheme.description.color } : {}),
                      ...(northTheme.description.fontSize ? { fontSize: northTheme.description.fontSize } : {}),
                      ...(northTheme.description.fontFamily ? { fontFamily: northTheme.description.fontFamily } : {}),
                      ...(northTheme.description.fontWeight ? { fontWeight: northTheme.description.fontWeight } : {}),
                      ...(northTheme.description.lineHeight ? { lineHeight: northTheme.description.lineHeight } : {}),
                      ...(northTheme.description.letterSpacing ? { letterSpacing: northTheme.description.letterSpacing } : {}),
                      ...(northTheme.description.textAlign ? { textAlign: northTheme.description.textAlign } : {}),
                      ...(northTheme.description.margin ? { margin: northTheme.description.margin } : {}),
                      ...(northTheme.description.padding ? { padding: northTheme.description.padding } : {})
                    } : {})
                  }}
                >
                  {regions.northDesc || 'Forteresses, cités royales et villages intemporels, un Rajasthan aux multiples visages.'}
                </p>
              </div>
              <div
                className="iv-north-grid"
                style={northTheme.grid ? {
                  ...(northTheme.grid.display ? { display: northTheme.grid.display } : {}),
                  ...(northTheme.grid.gridTemplateColumns ? { gridTemplateColumns: northTheme.grid.gridTemplateColumns } : {}),
                  ...(northTheme.grid.gap ? { gap: northTheme.grid.gap } : {})
                } : undefined}
              >
                {northTrips.map((trip, cardIndex) => {
                  const cardTheme = northTheme.cards?.[cardIndex] || {};
                  return (
                    <a
                      className="iv-north-card"
                      href={trip.href}
                      key={trip.href}
                      style={{
                        ...(regionsThemeData?.card ? {
                          ...(regionsThemeData.card.backgroundColor ? { backgroundColor: regionsThemeData.card.backgroundColor } : {}),
                          ...(regionsThemeData.card.borderRadius ? { borderRadius: regionsThemeData.card.borderRadius } : {}),
                          ...(regionsThemeData.card.border ? { border: regionsThemeData.card.border } : {})
                        } : {}),
                        ...(cardTheme.container ? {
                          ...(cardTheme.container.backgroundColor ? { backgroundColor: cardTheme.container.backgroundColor } : {}),
                          ...(cardTheme.container.height ? { height: cardTheme.container.height } : {}),
                          ...(cardTheme.container.border ? { border: cardTheme.container.border } : {}),
                          ...(cardTheme.container.borderRadius ? { borderRadius: cardTheme.container.borderRadius } : {}),
                          ...(cardTheme.container.boxShadow ? { boxShadow: cardTheme.container.boxShadow } : {}),
                          ...(cardTheme.container.padding ? { padding: cardTheme.container.padding } : {}),
                          ...(cardTheme.container.margin ? { margin: cardTheme.container.margin } : {})
                        } : {})
                      }}
                    >
                      <img
                        src={trip.image}
                        srcSet={`${trip.image} 960w`}
                        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 45vw, 27vw"
                        alt={trip.title}
                        width={trip.width || '4032'}
                        height={trip.height || '3024'}
                        loading="lazy"
                        decoding="async"
                        style={cardTheme.image ? {
                          ...(cardTheme.image.width ? { width: cardTheme.image.width } : {}),
                          ...(cardTheme.image.height ? { height: cardTheme.image.height } : {}),
                          ...(cardTheme.image.objectFit ? { objectFit: cardTheme.image.objectFit } : {}),
                          ...(cardTheme.image.objectPosition ? { objectPosition: cardTheme.image.objectPosition } : {}),
                          ...(cardTheme.image.opacity ? { opacity: cardTheme.image.opacity } : {}),
                          ...(cardTheme.image.borderRadius ? { borderRadius: cardTheme.image.borderRadius } : {})
                        } : undefined}
                      />
                      {cardTheme.overlay?.background && (
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: cardTheme.overlay.background,
                            pointerEvents: 'none',
                            zIndex: 0
                          }}
                        />
                      )}
                      <div
                        className="iv-north-copy"
                        style={cardTheme.copy ? {
                          ...(cardTheme.copy.left ? { left: cardTheme.copy.left } : {}),
                          ...(cardTheme.copy.right ? { right: cardTheme.copy.right } : {}),
                          ...(cardTheme.copy.bottom ? { bottom: cardTheme.copy.bottom } : {})
                        } : undefined}
                      >
                        <p
                          className="iv-north-eyebrow"
                          style={{
                            ...(regionsThemeData?.cardEyebrow ? {
                              ...(regionsThemeData.cardEyebrow.color ? { color: regionsThemeData.cardEyebrow.color } : {}),
                              ...(regionsThemeData.cardEyebrow.fontSize ? { fontSize: regionsThemeData.cardEyebrow.fontSize } : {}),
                              ...(regionsThemeData.cardEyebrow.letterSpacing ? { letterSpacing: regionsThemeData.cardEyebrow.letterSpacing } : {}),
                              ...(regionsThemeData.cardEyebrow.textTransform ? { textTransform: regionsThemeData.cardEyebrow.textTransform } : {})
                            } : {}),
                            ...(cardTheme.eyebrow ? {
                              ...(cardTheme.eyebrow.color ? { color: cardTheme.eyebrow.color } : {}),
                              ...(cardTheme.eyebrow.fontSize ? { fontSize: cardTheme.eyebrow.fontSize } : {}),
                              ...(cardTheme.eyebrow.fontFamily ? { fontFamily: cardTheme.eyebrow.fontFamily } : {}),
                              ...(cardTheme.eyebrow.fontWeight ? { fontWeight: cardTheme.eyebrow.fontWeight } : {}),
                              ...(cardTheme.eyebrow.lineHeight ? { lineHeight: cardTheme.eyebrow.lineHeight } : {}),
                              ...(cardTheme.eyebrow.letterSpacing ? { letterSpacing: cardTheme.eyebrow.letterSpacing } : {}),
                              ...(cardTheme.eyebrow.textAlign ? { textAlign: cardTheme.eyebrow.textAlign } : {}),
                              ...(cardTheme.eyebrow.margin ? { margin: cardTheme.eyebrow.margin } : {}),
                              ...(cardTheme.eyebrow.padding ? { padding: cardTheme.eyebrow.padding } : {}),
                              ...(cardTheme.eyebrow.textTransform ? { textTransform: cardTheme.eyebrow.textTransform } : {})
                            } : {})
                          }}
                        >
                          {trip.eyebrow}
                        </p>
                        <h3
                          style={{
                            ...(regionsThemeData?.cardTitle ? {
                              ...(regionsThemeData.cardTitle.color ? { color: regionsThemeData.cardTitle.color } : {}),
                              ...(regionsThemeData.cardTitle.fontSize ? { fontSize: regionsThemeData.cardTitle.fontSize } : {}),
                              ...(regionsThemeData.cardTitle.fontFamily ? { fontFamily: regionsThemeData.cardTitle.fontFamily } : {}),
                              ...(regionsThemeData.cardTitle.fontWeight ? { fontWeight: regionsThemeData.cardTitle.fontWeight } : {})
                            } : {}),
                            ...(cardTheme.title ? {
                              ...(cardTheme.title.color ? { color: cardTheme.title.color } : {}),
                              ...(cardTheme.title.fontSize ? { fontSize: cardTheme.title.fontSize } : {}),
                              ...(cardTheme.title.fontFamily ? { fontFamily: cardTheme.title.fontFamily } : {}),
                              ...(cardTheme.title.fontWeight ? { fontWeight: cardTheme.title.fontWeight } : {}),
                              ...(cardTheme.title.lineHeight ? { lineHeight: cardTheme.title.lineHeight } : {}),
                              ...(cardTheme.title.letterSpacing ? { letterSpacing: cardTheme.title.letterSpacing } : {}),
                              ...(cardTheme.title.textAlign ? { textAlign: cardTheme.title.textAlign } : {}),
                              ...(cardTheme.title.margin ? { margin: cardTheme.title.margin } : {}),
                              ...(cardTheme.title.padding ? { padding: cardTheme.title.padding } : {})
                            } : {})
                          }}
                        >
                          {trip.title}
                        </h3>
                        <p
                          className="iv-north-description"
                          style={{
                            ...(regionsThemeData?.cardDesc ? {
                              ...(regionsThemeData.cardDesc.color ? { color: regionsThemeData.cardDesc.color } : {}),
                              ...(regionsThemeData.cardDesc.fontSize ? { fontSize: regionsThemeData.cardDesc.fontSize } : {}),
                              ...(regionsThemeData.cardDesc.lineHeight ? { lineHeight: regionsThemeData.cardDesc.lineHeight } : {})
                            } : {}),
                            ...(cardTheme.description ? {
                              ...(cardTheme.description.color ? { color: cardTheme.description.color } : {}),
                              ...(cardTheme.description.fontSize ? { fontSize: cardTheme.description.fontSize } : {}),
                              ...(cardTheme.description.fontFamily ? { fontFamily: cardTheme.description.fontFamily } : {}),
                              ...(cardTheme.description.fontWeight ? { fontWeight: cardTheme.description.fontWeight } : {}),
                              ...(cardTheme.description.lineHeight ? { lineHeight: cardTheme.description.lineHeight } : {}),
                              ...(cardTheme.description.letterSpacing ? { letterSpacing: cardTheme.description.letterSpacing } : {}),
                              ...(cardTheme.description.textAlign ? { textAlign: cardTheme.description.textAlign } : {}),
                              ...(cardTheme.description.margin ? { margin: cardTheme.description.margin } : {}),
                              ...(cardTheme.description.padding ? { padding: cardTheme.description.padding } : {})
                            } : {})
                          }}
                        >
                          {trip.description}
                        </p>
                        <span
                          className="iv-north-link"
                          style={{
                            ...(regionsThemeData?.cardLink ? {
                              ...(regionsThemeData.cardLink.color ? { color: regionsThemeData.cardLink.color, borderColor: regionsThemeData.cardLink.color } : {}),
                              ...(regionsThemeData.cardLink.fontSize ? { fontSize: regionsThemeData.cardLink.fontSize } : {}),
                              ...(regionsThemeData.cardLink.letterSpacing ? { letterSpacing: regionsThemeData.cardLink.letterSpacing } : {}),
                              ...(regionsThemeData.cardLink.textTransform ? { textTransform: regionsThemeData.cardLink.textTransform } : {})
                            } : {}),
                            ...(cardTheme.link ? {
                              ...(cardTheme.link.color ? { color: cardTheme.link.color, borderColor: cardTheme.link.borderColor || cardTheme.link.color } : {}),
                              ...(cardTheme.link.fontSize ? { fontSize: cardTheme.link.fontSize } : {}),
                              ...(cardTheme.link.fontFamily ? { fontFamily: cardTheme.link.fontFamily } : {}),
                              ...(cardTheme.link.fontWeight ? { fontWeight: cardTheme.link.fontWeight } : {}),
                              ...(cardTheme.link.lineHeight ? { lineHeight: cardTheme.link.lineHeight } : {}),
                              ...(cardTheme.link.letterSpacing ? { letterSpacing: cardTheme.link.letterSpacing } : {}),
                              ...(cardTheme.link.textAlign ? { textAlign: cardTheme.link.textAlign } : {}),
                              ...(cardTheme.link.margin ? { margin: cardTheme.link.margin } : {}),
                              ...(cardTheme.link.padding ? { padding: cardTheme.link.padding } : {}),
                              ...(cardTheme.link.textTransform ? { textTransform: cardTheme.link.textTransform } : {}),
                              ...(cardTheme.link.borderBottom ? { borderBottom: cardTheme.link.borderBottom } : {}),
                              ...(cardTheme.link.textDecoration ? { textDecoration: cardTheme.link.textDecoration } : {})
                            } : {})
                          }}
                        >
                          {trip.link || 'Découvrir ce voyage'}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
              <style>{northStyles}</style>
            </section>
          );
        })()}

        {(() => {
          const southTheme = regionsThemeData?.south || {};
          const southTrips = regionalTrips.filter((trip) => trip.category === "south");

          return (
            <section
              className="iv-south"
              aria-labelledby="iv-south-title"
              style={{
                ...(regionsThemeData?.section ? {
                  ...(regionsThemeData.section.backgroundColor ? { backgroundColor: regionsThemeData.section.backgroundColor } : {}),
                  ...(regionsThemeData.section.margin ? { margin: regionsThemeData.section.margin } : {}),
                  ...(regionsThemeData.section.padding ? { padding: regionsThemeData.section.padding } : {})
                } : {}),
                ...(southTheme.section ? {
                  ...(southTheme.section.backgroundColor ? { backgroundColor: southTheme.section.backgroundColor } : {}),
                  ...(southTheme.section.color ? { color: southTheme.section.color } : {}),
                  ...(southTheme.section.padding ? { padding: southTheme.section.padding } : {}),
                  ...(southTheme.section.margin ? { margin: southTheme.section.margin } : {}),
                  ...(southTheme.section.width ? { width: southTheme.section.width } : {})
                } : {})
              }}
            >
              <div className="iv-south-heading">
                <h2
                  id="iv-south-title"
                  style={{
                    ...(regionsThemeData?.title ? {
                      ...(regionsThemeData.title.color ? { color: regionsThemeData.title.color } : {}),
                      ...(regionsThemeData.title.fontSize ? { fontSize: regionsThemeData.title.fontSize } : {}),
                      ...(regionsThemeData.title.fontFamily ? { fontFamily: regionsThemeData.title.fontFamily } : {})
                    } : {}),
                    ...(southTheme.heading ? {
                      ...(southTheme.heading.color ? { color: southTheme.heading.color } : {}),
                      ...(southTheme.heading.fontSize ? { fontSize: southTheme.heading.fontSize } : {}),
                      ...(southTheme.heading.fontFamily ? { fontFamily: southTheme.heading.fontFamily } : {}),
                      ...(southTheme.heading.fontWeight ? { fontWeight: southTheme.heading.fontWeight } : {}),
                      ...(southTheme.heading.lineHeight ? { lineHeight: southTheme.heading.lineHeight } : {}),
                      ...(southTheme.heading.letterSpacing ? { letterSpacing: southTheme.heading.letterSpacing } : {}),
                      ...(southTheme.heading.textAlign ? { textAlign: southTheme.heading.textAlign } : {}),
                      ...(southTheme.heading.margin ? { margin: southTheme.heading.margin } : {})
                    } : {})
                  }}
                >
                  {regions.southTitle || 'Inde du Sud'}
                </h2>
                <p
                  style={{
                    ...(regionsThemeData?.desc ? {
                      ...(regionsThemeData.desc.color ? { color: regionsThemeData.desc.color } : {}),
                      ...(regionsThemeData.desc.fontSize ? { fontSize: regionsThemeData.desc.fontSize } : {})
                    } : {}),
                    ...(southTheme.description ? {
                      ...(southTheme.description.color ? { color: southTheme.description.color } : {}),
                      ...(southTheme.description.fontSize ? { fontSize: southTheme.description.fontSize } : {}),
                      ...(southTheme.description.fontFamily ? { fontFamily: southTheme.description.fontFamily } : {}),
                      ...(southTheme.description.fontWeight ? { fontWeight: southTheme.description.fontWeight } : {}),
                      ...(southTheme.description.lineHeight ? { lineHeight: southTheme.description.lineHeight } : {}),
                      ...(southTheme.description.letterSpacing ? { letterSpacing: southTheme.description.letterSpacing } : {}),
                      ...(southTheme.description.textAlign ? { textAlign: southTheme.description.textAlign } : {}),
                      ...(southTheme.description.margin ? { margin: southTheme.description.margin } : {}),
                      ...(southTheme.description.padding ? { padding: southTheme.description.padding } : {})
                    } : {})
                  }}
                >
                  {regions.southDesc || 'Temples millénaires, paysages luxuriants et art de vivre, une Inde tout en douceur.'}
                </p>
              </div>
              <div
                className="iv-south-grid"
                style={southTheme.grid ? {
                  ...(southTheme.grid.display ? { display: southTheme.grid.display } : {}),
                  ...(southTheme.grid.gridTemplateColumns ? { gridTemplateColumns: southTheme.grid.gridTemplateColumns } : {}),
                  ...(southTheme.grid.gap ? { gap: southTheme.grid.gap } : {})
                } : undefined}
              >
                {southTrips.map((trip, cardIndex) => {
                  const cardTheme = southTheme.cards?.[cardIndex] || {};
                  return (
                    <a
                      className="iv-south-card"
                      href={trip.href}
                      key={trip.href}
                      style={{
                        ...(regionsThemeData?.card ? {
                          ...(regionsThemeData.card.backgroundColor ? { backgroundColor: regionsThemeData.card.backgroundColor } : {}),
                          ...(regionsThemeData.card.borderRadius ? { borderRadius: regionsThemeData.card.borderRadius } : {}),
                          ...(regionsThemeData.card.border ? { border: regionsThemeData.card.border } : {})
                        } : {}),
                        ...(cardTheme.container ? {
                          ...(cardTheme.container.backgroundColor ? { backgroundColor: cardTheme.container.backgroundColor } : {}),
                          ...(cardTheme.container.height ? { height: cardTheme.container.height } : {}),
                          ...(cardTheme.container.border ? { border: cardTheme.container.border } : {}),
                          ...(cardTheme.container.borderRadius ? { borderRadius: cardTheme.container.borderRadius } : {}),
                          ...(cardTheme.container.boxShadow ? { boxShadow: cardTheme.container.boxShadow } : {}),
                          ...(cardTheme.container.padding ? { padding: cardTheme.container.padding } : {}),
                          ...(cardTheme.container.margin ? { margin: cardTheme.container.margin } : {})
                        } : {})
                      }}
                    >
                      <img
                        src={trip.image}
                        srcSet={`${trip.image} 960w`}
                        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 45vw, 27vw"
                        alt={trip.title}
                        width={trip.width}
                        height={trip.height}
                        loading="lazy"
                        decoding="async"
                        style={cardTheme.image ? {
                          ...(cardTheme.image.width ? { width: cardTheme.image.width } : {}),
                          ...(cardTheme.image.height ? { height: cardTheme.image.height } : {}),
                          ...(cardTheme.image.objectFit ? { objectFit: cardTheme.image.objectFit } : {}),
                          ...(cardTheme.image.objectPosition ? { objectPosition: cardTheme.image.objectPosition } : {}),
                          ...(cardTheme.image.opacity ? { opacity: cardTheme.image.opacity } : {}),
                          ...(cardTheme.image.borderRadius ? { borderRadius: cardTheme.image.borderRadius } : {})
                        } : undefined}
                      />
                      {cardTheme.overlay?.background && (
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: cardTheme.overlay.background,
                            pointerEvents: 'none',
                            zIndex: 0
                          }}
                        />
                      )}
                      <div
                        className="iv-south-copy"
                        style={cardTheme.copy ? {
                          ...(cardTheme.copy.left ? { left: cardTheme.copy.left } : {}),
                          ...(cardTheme.copy.right ? { right: cardTheme.copy.right } : {}),
                          ...(cardTheme.copy.bottom ? { bottom: cardTheme.copy.bottom } : {})
                        } : undefined}
                      >
                        <p
                          className="iv-south-eyebrow"
                          style={{
                            ...(regionsThemeData?.cardEyebrow ? {
                              ...(regionsThemeData.cardEyebrow.color ? { color: regionsThemeData.cardEyebrow.color } : {}),
                              ...(regionsThemeData.cardEyebrow.fontSize ? { fontSize: regionsThemeData.cardEyebrow.fontSize } : {}),
                              ...(regionsThemeData.cardEyebrow.letterSpacing ? { letterSpacing: regionsThemeData.cardEyebrow.letterSpacing } : {}),
                              ...(regionsThemeData.cardEyebrow.textTransform ? { textTransform: regionsThemeData.cardEyebrow.textTransform } : {})
                            } : {}),
                            ...(cardTheme.eyebrow ? {
                              ...(cardTheme.eyebrow.color ? { color: cardTheme.eyebrow.color } : {}),
                              ...(cardTheme.eyebrow.fontSize ? { fontSize: cardTheme.eyebrow.fontSize } : {}),
                              ...(cardTheme.eyebrow.fontFamily ? { fontFamily: cardTheme.eyebrow.fontFamily } : {}),
                              ...(cardTheme.eyebrow.fontWeight ? { fontWeight: cardTheme.eyebrow.fontWeight } : {}),
                              ...(cardTheme.eyebrow.lineHeight ? { lineHeight: cardTheme.eyebrow.lineHeight } : {}),
                              ...(cardTheme.eyebrow.letterSpacing ? { letterSpacing: cardTheme.eyebrow.letterSpacing } : {}),
                              ...(cardTheme.eyebrow.textAlign ? { textAlign: cardTheme.eyebrow.textAlign } : {}),
                              ...(cardTheme.eyebrow.margin ? { margin: cardTheme.eyebrow.margin } : {}),
                              ...(cardTheme.eyebrow.padding ? { padding: cardTheme.eyebrow.padding } : {}),
                              ...(cardTheme.eyebrow.textTransform ? { textTransform: cardTheme.eyebrow.textTransform } : {})
                            } : {})
                          }}
                        >
                          {trip.eyebrow}
                        </p>
                        <h3
                          style={{
                            ...(regionsThemeData?.cardTitle ? {
                              ...(regionsThemeData.cardTitle.color ? { color: regionsThemeData.cardTitle.color } : {}),
                              ...(regionsThemeData.cardTitle.fontSize ? { fontSize: regionsThemeData.cardTitle.fontSize } : {}),
                              ...(regionsThemeData.cardTitle.fontFamily ? { fontFamily: regionsThemeData.cardTitle.fontFamily } : {}),
                              ...(regionsThemeData.cardTitle.fontWeight ? { fontWeight: regionsThemeData.cardTitle.fontWeight } : {})
                            } : {}),
                            ...(cardTheme.title ? {
                              ...(cardTheme.title.color ? { color: cardTheme.title.color } : {}),
                              ...(cardTheme.title.fontSize ? { fontSize: cardTheme.title.fontSize } : {}),
                              ...(cardTheme.title.fontFamily ? { fontFamily: cardTheme.title.fontFamily } : {}),
                              ...(cardTheme.title.fontWeight ? { fontWeight: cardTheme.title.fontWeight } : {}),
                              ...(cardTheme.title.lineHeight ? { lineHeight: cardTheme.title.lineHeight } : {}),
                              ...(cardTheme.title.letterSpacing ? { letterSpacing: cardTheme.title.letterSpacing } : {}),
                              ...(cardTheme.title.textAlign ? { textAlign: cardTheme.title.textAlign } : {}),
                              ...(cardTheme.title.margin ? { margin: cardTheme.title.margin } : {}),
                              ...(cardTheme.title.padding ? { padding: cardTheme.title.padding } : {})
                            } : {})
                          }}
                        >
                          {trip.title}
                        </h3>
                        <p
                          className="iv-south-description"
                          style={{
                            ...(regionsThemeData?.cardDesc ? {
                              ...(regionsThemeData.cardDesc.color ? { color: regionsThemeData.cardDesc.color } : {}),
                              ...(regionsThemeData.cardDesc.fontSize ? { fontSize: regionsThemeData.cardDesc.fontSize } : {}),
                              ...(regionsThemeData.cardDesc.lineHeight ? { lineHeight: regionsThemeData.cardDesc.lineHeight } : {})
                            } : {}),
                            ...(cardTheme.description ? {
                              ...(cardTheme.description.color ? { color: cardTheme.description.color } : {}),
                              ...(cardTheme.description.fontSize ? { fontSize: cardTheme.description.fontSize } : {}),
                              ...(cardTheme.description.fontFamily ? { fontFamily: cardTheme.description.fontFamily } : {}),
                              ...(cardTheme.description.fontWeight ? { fontWeight: cardTheme.description.fontWeight } : {}),
                              ...(cardTheme.description.lineHeight ? { lineHeight: cardTheme.description.lineHeight } : {}),
                              ...(cardTheme.description.letterSpacing ? { letterSpacing: cardTheme.description.letterSpacing } : {}),
                              ...(cardTheme.description.textAlign ? { textAlign: cardTheme.description.textAlign } : {}),
                              ...(cardTheme.description.margin ? { margin: cardTheme.description.margin } : {}),
                              ...(cardTheme.description.padding ? { padding: cardTheme.description.padding } : {})
                            } : {})
                          }}
                        >
                          {trip.description}
                        </p>
                        <span
                          className="iv-south-link"
                          style={{
                            ...(regionsThemeData?.cardLink ? {
                              ...(regionsThemeData.cardLink.color ? { color: regionsThemeData.cardLink.color, borderColor: regionsThemeData.cardLink.color } : {}),
                              ...(regionsThemeData.cardLink.fontSize ? { fontSize: regionsThemeData.cardLink.fontSize } : {}),
                              ...(regionsThemeData.cardLink.letterSpacing ? { letterSpacing: regionsThemeData.cardLink.letterSpacing } : {}),
                              ...(regionsThemeData.cardLink.textTransform ? { textTransform: regionsThemeData.cardLink.textTransform } : {})
                            } : {}),
                            ...(cardTheme.link ? {
                              ...(cardTheme.link.color ? { color: cardTheme.link.color, borderColor: cardTheme.link.borderColor || cardTheme.link.color } : {}),
                              ...(cardTheme.link.fontSize ? { fontSize: cardTheme.link.fontSize } : {}),
                              ...(cardTheme.link.fontFamily ? { fontFamily: cardTheme.link.fontFamily } : {}),
                              ...(cardTheme.link.fontWeight ? { fontWeight: cardTheme.link.fontWeight } : {}),
                              ...(cardTheme.link.lineHeight ? { lineHeight: cardTheme.link.lineHeight } : {}),
                              ...(cardTheme.link.letterSpacing ? { letterSpacing: cardTheme.link.letterSpacing } : {}),
                              ...(cardTheme.link.textAlign ? { textAlign: cardTheme.link.textAlign } : {}),
                              ...(cardTheme.link.margin ? { margin: cardTheme.link.margin } : {}),
                              ...(cardTheme.link.padding ? { padding: cardTheme.link.padding } : {}),
                              ...(cardTheme.link.textTransform ? { textTransform: cardTheme.link.textTransform } : {}),
                              ...(cardTheme.link.borderBottom ? { borderBottom: cardTheme.link.borderBottom } : {}),
                              ...(cardTheme.link.textDecoration ? { textDecoration: cardTheme.link.textDecoration } : {})
                            } : {})
                          }}
                        >
                          {trip.link || 'Découvrir ce voyage'}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
              <style>{southStyles}</style>
            </section>
          );
        })()}

        {(() => {
          const mountainTheme = regionsThemeData?.mountain || {};
          const mountainTrips = regionalTrips.filter((trip) => trip.category === "mountain");

          return (
            <section
              className="iv-mountain"
              aria-labelledby="iv-mountain-title"
              style={{
                ...(regionsThemeData?.section ? {
                  ...(regionsThemeData.section.backgroundColor ? { backgroundColor: regionsThemeData.section.backgroundColor } : {}),
                  ...(regionsThemeData.section.margin ? { margin: regionsThemeData.section.margin } : {}),
                  ...(regionsThemeData.section.padding ? { padding: regionsThemeData.section.padding } : {})
                } : {}),
                ...(mountainTheme.section ? {
                  ...(mountainTheme.section.backgroundColor ? { backgroundColor: mountainTheme.section.backgroundColor } : {}),
                  ...(mountainTheme.section.color ? { color: mountainTheme.section.color } : {}),
                  ...(mountainTheme.section.padding ? { padding: mountainTheme.section.padding } : {}),
                  ...(mountainTheme.section.margin ? { margin: mountainTheme.section.margin } : {}),
                  ...(mountainTheme.section.width ? { width: mountainTheme.section.width } : {})
                } : {})
              }}
            >
              <div className="iv-mountain-heading">
                <h2
                  id="iv-mountain-title"
                  style={{
                    ...(regionsThemeData?.title ? {
                      ...(regionsThemeData.title.color ? { color: regionsThemeData.title.color } : {}),
                      ...(regionsThemeData.title.fontSize ? { fontSize: regionsThemeData.title.fontSize } : {}),
                      ...(regionsThemeData.title.fontFamily ? { fontFamily: regionsThemeData.title.fontFamily } : {})
                    } : {}),
                    ...(mountainTheme.heading ? {
                      ...(mountainTheme.heading.color ? { color: mountainTheme.heading.color } : {}),
                      ...(mountainTheme.heading.fontSize ? { fontSize: mountainTheme.heading.fontSize } : {}),
                      ...(mountainTheme.heading.fontFamily ? { fontFamily: mountainTheme.heading.fontFamily } : {}),
                      ...(mountainTheme.heading.fontWeight ? { fontWeight: mountainTheme.heading.fontWeight } : {}),
                      ...(mountainTheme.heading.lineHeight ? { lineHeight: mountainTheme.heading.lineHeight } : {}),
                      ...(mountainTheme.heading.letterSpacing ? { letterSpacing: mountainTheme.heading.letterSpacing } : {}),
                      ...(mountainTheme.heading.textAlign ? { textAlign: mountainTheme.heading.textAlign } : {}),
                      ...(mountainTheme.heading.margin ? { margin: mountainTheme.heading.margin } : {})
                    } : {})
                  }}
                >
                  {regions.mountainTitle || 'Himalaya & Ladakh'}
                </h2>
                <p
                  style={{
                    ...(regionsThemeData?.desc ? {
                      ...(regionsThemeData.desc.color ? { color: regionsThemeData.desc.color } : {}),
                      ...(regionsThemeData.desc.fontSize ? { fontSize: regionsThemeData.desc.fontSize } : {})
                    } : {}),
                    ...(mountainTheme.description ? {
                      ...(mountainTheme.description.color ? { color: mountainTheme.description.color } : {}),
                      ...(mountainTheme.description.fontSize ? { fontSize: mountainTheme.description.fontSize } : {}),
                      ...(mountainTheme.description.fontFamily ? { fontFamily: mountainTheme.description.fontFamily } : {}),
                      ...(mountainTheme.description.fontWeight ? { fontWeight: mountainTheme.description.fontWeight } : {}),
                      ...(mountainTheme.description.lineHeight ? { lineHeight: mountainTheme.description.lineHeight } : {}),
                      ...(mountainTheme.description.letterSpacing ? { letterSpacing: mountainTheme.description.letterSpacing } : {}),
                      ...(mountainTheme.description.textAlign ? { textAlign: mountainTheme.description.textAlign } : {}),
                      ...(mountainTheme.description.margin ? { margin: mountainTheme.description.margin } : {}),
                      ...(mountainTheme.description.padding ? { padding: mountainTheme.description.padding } : {})
                    } : {})
                  }}
                >
                  {regions.mountainDesc || 'Grands espaces, monastères et lacs d’altitude, une autre idée du temps.'}
                </p>
              </div>
              <div
                className="iv-mountain-grid"
                style={mountainTheme.grid ? {
                  ...(mountainTheme.grid.display ? { display: mountainTheme.grid.display } : {}),
                  ...(mountainTheme.grid.gridTemplateColumns ? { gridTemplateColumns: mountainTheme.grid.gridTemplateColumns } : {}),
                  ...(mountainTheme.grid.gap ? { gap: mountainTheme.grid.gap } : {})
                } : undefined}
              >
                {mountainTrips.map((trip, cardIndex) => {
                  const cardTheme = mountainTheme.cards?.[cardIndex] || {};
                  return (
                    <a
                      className="iv-mountain-card"
                      href={trip.href}
                      key={trip.href}
                      style={{
                        ...(regionsThemeData?.card ? {
                          ...(regionsThemeData.card.backgroundColor ? { backgroundColor: regionsThemeData.card.backgroundColor } : {}),
                          ...(regionsThemeData.card.borderRadius ? { borderRadius: regionsThemeData.card.borderRadius } : {}),
                          ...(regionsThemeData.card.border ? { border: regionsThemeData.card.border } : {})
                        } : {}),
                        ...(cardTheme.container ? {
                          ...(cardTheme.container.backgroundColor ? { backgroundColor: cardTheme.container.backgroundColor } : {}),
                          ...(cardTheme.container.height ? { height: cardTheme.container.height } : {}),
                          ...(cardTheme.container.border ? { border: cardTheme.container.border } : {}),
                          ...(cardTheme.container.borderRadius ? { borderRadius: cardTheme.container.borderRadius } : {}),
                          ...(cardTheme.container.boxShadow ? { boxShadow: cardTheme.container.boxShadow } : {}),
                          ...(cardTheme.container.padding ? { padding: cardTheme.container.padding } : {}),
                          ...(cardTheme.container.margin ? { margin: cardTheme.container.margin } : {})
                        } : {})
                      }}
                    >
                      <img
                        src={trip.image}
                        srcSet={`${trip.image} 960w`}
                        sizes="(max-width: 700px) 100vw, 45vw"
                        alt={trip.title}
                        width={trip.width}
                        height={trip.height}
                        loading="lazy"
                        decoding="async"
                        style={cardTheme.image ? {
                          ...(cardTheme.image.width ? { width: cardTheme.image.width } : {}),
                          ...(cardTheme.image.height ? { height: cardTheme.image.height } : {}),
                          ...(cardTheme.image.objectFit ? { objectFit: cardTheme.image.objectFit } : {}),
                          ...(cardTheme.image.objectPosition ? { objectPosition: cardTheme.image.objectPosition } : {}),
                          ...(cardTheme.image.opacity ? { opacity: cardTheme.image.opacity } : {}),
                          ...(cardTheme.image.borderRadius ? { borderRadius: cardTheme.image.borderRadius } : {})
                        } : undefined}
                      />
                      {cardTheme.overlay?.background && (
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: cardTheme.overlay.background,
                            pointerEvents: 'none',
                            zIndex: 0
                          }}
                        />
                      )}
                      <div
                        className="iv-mountain-copy"
                        style={cardTheme.copy ? {
                          ...(cardTheme.copy.left ? { left: cardTheme.copy.left } : {}),
                          ...(cardTheme.copy.right ? { right: cardTheme.copy.right } : {}),
                          ...(cardTheme.copy.bottom ? { bottom: cardTheme.copy.bottom } : {})
                        } : undefined}
                      >
                        <p
                          className="iv-mountain-eyebrow"
                          style={{
                            ...(regionsThemeData?.cardEyebrow ? {
                              ...(regionsThemeData.cardEyebrow.color ? { color: regionsThemeData.cardEyebrow.color } : {}),
                              ...(regionsThemeData.cardEyebrow.fontSize ? { fontSize: regionsThemeData.cardEyebrow.fontSize } : {}),
                              ...(regionsThemeData.cardEyebrow.letterSpacing ? { letterSpacing: regionsThemeData.cardEyebrow.letterSpacing } : {}),
                              ...(regionsThemeData.cardEyebrow.textTransform ? { textTransform: regionsThemeData.cardEyebrow.textTransform } : {})
                            } : {}),
                            ...(cardTheme.eyebrow ? {
                              ...(cardTheme.eyebrow.color ? { color: cardTheme.eyebrow.color } : {}),
                              ...(cardTheme.eyebrow.fontSize ? { fontSize: cardTheme.eyebrow.fontSize } : {}),
                              ...(cardTheme.eyebrow.fontFamily ? { fontFamily: cardTheme.eyebrow.fontFamily } : {}),
                              ...(cardTheme.eyebrow.fontWeight ? { fontWeight: cardTheme.eyebrow.fontWeight } : {}),
                              ...(cardTheme.eyebrow.lineHeight ? { lineHeight: cardTheme.eyebrow.lineHeight } : {}),
                              ...(cardTheme.eyebrow.letterSpacing ? { letterSpacing: cardTheme.eyebrow.letterSpacing } : {}),
                              ...(cardTheme.eyebrow.textAlign ? { textAlign: cardTheme.eyebrow.textAlign } : {}),
                              ...(cardTheme.eyebrow.margin ? { margin: cardTheme.eyebrow.margin } : {}),
                              ...(cardTheme.eyebrow.padding ? { padding: cardTheme.eyebrow.padding } : {}),
                              ...(cardTheme.eyebrow.textTransform ? { textTransform: cardTheme.eyebrow.textTransform } : {})
                            } : {})
                          }}
                        >
                          {trip.eyebrow}
                        </p>
                        <h3
                          style={{
                            ...(regionsThemeData?.cardTitle ? {
                              ...(regionsThemeData.cardTitle.color ? { color: regionsThemeData.cardTitle.color } : {}),
                              ...(regionsThemeData.cardTitle.fontSize ? { fontSize: regionsThemeData.cardTitle.fontSize } : {}),
                              ...(regionsThemeData.cardTitle.fontFamily ? { fontFamily: regionsThemeData.cardTitle.fontFamily } : {}),
                              ...(regionsThemeData.cardTitle.fontWeight ? { fontWeight: regionsThemeData.cardTitle.fontWeight } : {})
                            } : {}),
                            ...(cardTheme.title ? {
                              ...(cardTheme.title.color ? { color: cardTheme.title.color } : {}),
                              ...(cardTheme.title.fontSize ? { fontSize: cardTheme.title.fontSize } : {}),
                              ...(cardTheme.title.fontFamily ? { fontFamily: cardTheme.title.fontFamily } : {}),
                              ...(cardTheme.title.fontWeight ? { fontWeight: cardTheme.title.fontWeight } : {}),
                              ...(cardTheme.title.lineHeight ? { lineHeight: cardTheme.title.lineHeight } : {}),
                              ...(cardTheme.title.letterSpacing ? { letterSpacing: cardTheme.title.letterSpacing } : {}),
                              ...(cardTheme.title.textAlign ? { textAlign: cardTheme.title.textAlign } : {}),
                              ...(cardTheme.title.margin ? { margin: cardTheme.title.margin } : {}),
                              ...(cardTheme.title.padding ? { padding: cardTheme.title.padding } : {})
                            } : {})
                          }}
                        >
                          {trip.title}
                        </h3>
                        <p
                          className="iv-mountain-description"
                          style={{
                            ...(regionsThemeData?.cardDesc ? {
                              ...(regionsThemeData.cardDesc.color ? { color: regionsThemeData.cardDesc.color } : {}),
                              ...(regionsThemeData.cardDesc.fontSize ? { fontSize: regionsThemeData.cardDesc.fontSize } : {}),
                              ...(regionsThemeData.cardDesc.lineHeight ? { lineHeight: regionsThemeData.cardDesc.lineHeight } : {})
                            } : {}),
                            ...(cardTheme.description ? {
                              ...(cardTheme.description.color ? { color: cardTheme.description.color } : {}),
                              ...(cardTheme.description.fontSize ? { fontSize: cardTheme.description.fontSize } : {}),
                              ...(cardTheme.description.fontFamily ? { fontFamily: cardTheme.description.fontFamily } : {}),
                              ...(cardTheme.description.fontWeight ? { fontWeight: cardTheme.description.fontWeight } : {}),
                              ...(cardTheme.description.lineHeight ? { lineHeight: cardTheme.description.lineHeight } : {}),
                              ...(cardTheme.description.letterSpacing ? { letterSpacing: cardTheme.description.letterSpacing } : {}),
                              ...(cardTheme.description.textAlign ? { textAlign: cardTheme.description.textAlign } : {}),
                              ...(cardTheme.description.margin ? { margin: cardTheme.description.margin } : {}),
                              ...(cardTheme.description.padding ? { padding: cardTheme.description.padding } : {})
                            } : {})
                          }}
                        >
                          {trip.description}
                        </p>
                        <span
                          className="iv-mountain-link"
                          style={{
                            ...(regionsThemeData?.cardLink ? {
                              ...(regionsThemeData.cardLink.color ? { color: regionsThemeData.cardLink.color, borderColor: regionsThemeData.cardLink.color } : {}),
                              ...(regionsThemeData.cardLink.fontSize ? { fontSize: regionsThemeData.cardLink.fontSize } : {}),
                              ...(regionsThemeData.cardLink.letterSpacing ? { letterSpacing: regionsThemeData.cardLink.letterSpacing } : {}),
                              ...(regionsThemeData.cardLink.textTransform ? { textTransform: regionsThemeData.cardLink.textTransform } : {})
                            } : {}),
                            ...(cardTheme.link ? {
                              ...(cardTheme.link.color ? { color: cardTheme.link.color, borderColor: cardTheme.link.borderColor || cardTheme.link.color } : {}),
                              ...(cardTheme.link.fontSize ? { fontSize: cardTheme.link.fontSize } : {}),
                              ...(cardTheme.link.fontFamily ? { fontFamily: cardTheme.link.fontFamily } : {}),
                              ...(cardTheme.link.fontWeight ? { fontWeight: cardTheme.link.fontWeight } : {}),
                              ...(cardTheme.link.lineHeight ? { lineHeight: cardTheme.link.lineHeight } : {}),
                              ...(cardTheme.link.letterSpacing ? { letterSpacing: cardTheme.link.letterSpacing } : {}),
                              ...(cardTheme.link.textAlign ? { textAlign: cardTheme.link.textAlign } : {}),
                              ...(cardTheme.link.margin ? { margin: cardTheme.link.margin } : {}),
                              ...(cardTheme.link.padding ? { padding: cardTheme.link.padding } : {}),
                              ...(cardTheme.link.textTransform ? { textTransform: cardTheme.link.textTransform } : {}),
                              ...(cardTheme.link.borderBottom ? { borderBottom: cardTheme.link.borderBottom } : {}),
                              ...(cardTheme.link.textDecoration ? { textDecoration: cardTheme.link.textDecoration } : {})
                            } : {})
                          }}
                        >
                          {trip.link || 'Découvrir ce voyage'}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
              <style>{mountainStyles}</style>
            </section>
          );
        })()}

        {(() => {
          const cultureTheme = regionsThemeData?.culture || {};
          const cultureTrips = regionalTrips.filter((trip) => trip.category === "culture");

          return (
            <section
              className="iv-culture"
              aria-labelledby="iv-culture-title"
              style={{
                ...(regionsThemeData?.section ? {
                  ...(regionsThemeData.section.backgroundColor ? { backgroundColor: regionsThemeData.section.backgroundColor } : {}),
                  ...(regionsThemeData.section.margin ? { margin: regionsThemeData.section.margin } : {}),
                  ...(regionsThemeData.section.padding ? { padding: regionsThemeData.section.padding } : {})
                } : {}),
                ...(cultureTheme.section ? {
                  ...(cultureTheme.section.backgroundColor ? { backgroundColor: cultureTheme.section.backgroundColor } : {}),
                  ...(cultureTheme.section.color ? { color: cultureTheme.section.color } : {}),
                  ...(cultureTheme.section.padding ? { padding: cultureTheme.section.padding } : {}),
                  ...(cultureTheme.section.margin ? { margin: cultureTheme.section.margin } : {}),
                  ...(cultureTheme.section.width ? { width: cultureTheme.section.width } : {})
                } : {})
              }}
            >
              <div className="iv-culture-heading">
                <h2
                  id="iv-culture-title"
                  style={{
                    ...(regionsThemeData?.title ? {
                      ...(regionsThemeData.title.color ? { color: regionsThemeData.title.color } : {}),
                      ...(regionsThemeData.title.fontSize ? { fontSize: regionsThemeData.title.fontSize } : {}),
                      ...(regionsThemeData.title.fontFamily ? { fontFamily: regionsThemeData.title.fontFamily } : {})
                    } : {}),
                    ...(cultureTheme.heading ? {
                      ...(cultureTheme.heading.color ? { color: cultureTheme.heading.color } : {}),
                      ...(cultureTheme.heading.fontSize ? { fontSize: cultureTheme.heading.fontSize } : {}),
                      ...(cultureTheme.heading.fontFamily ? { fontFamily: cultureTheme.heading.fontFamily } : {}),
                      ...(cultureTheme.heading.fontWeight ? { fontWeight: cultureTheme.heading.fontWeight } : {}),
                      ...(cultureTheme.heading.lineHeight ? { lineHeight: cultureTheme.heading.lineHeight } : {}),
                      ...(cultureTheme.heading.letterSpacing ? { letterSpacing: cultureTheme.heading.letterSpacing } : {}),
                      ...(cultureTheme.heading.textAlign ? { textAlign: cultureTheme.heading.textAlign } : {}),
                      ...(cultureTheme.heading.margin ? { margin: cultureTheme.heading.margin } : {})
                    } : {})
                  }}
                >
                  {regions.cultureTitle || 'Gange & cultures'}
                </h2>
                <p
                  style={{
                    ...(regionsThemeData?.desc ? {
                      ...(regionsThemeData.desc.color ? { color: regionsThemeData.desc.color } : {}),
                      ...(regionsThemeData.desc.fontSize ? { fontSize: regionsThemeData.desc.fontSize } : {})
                    } : {}),
                    ...(cultureTheme.description ? {
                      ...(cultureTheme.description.color ? { color: cultureTheme.description.color } : {}),
                      ...(cultureTheme.description.fontSize ? { fontSize: cultureTheme.description.fontSize } : {}),
                      ...(cultureTheme.description.fontFamily ? { fontFamily: cultureTheme.description.fontFamily } : {}),
                      ...(cultureTheme.description.fontWeight ? { fontWeight: cultureTheme.description.fontWeight } : {}),
                      ...(cultureTheme.description.lineHeight ? { lineHeight: cultureTheme.description.lineHeight } : {}),
                      ...(cultureTheme.description.letterSpacing ? { letterSpacing: cultureTheme.description.letterSpacing } : {}),
                      ...(cultureTheme.description.textAlign ? { textAlign: cultureTheme.description.textAlign } : {}),
                      ...(cultureTheme.description.margin ? { margin: cultureTheme.description.margin } : {}),
                      ...(cultureTheme.description.padding ? { padding: cultureTheme.description.padding } : {})
                    } : {})
                  }}
                >
                  {regions.cultureDesc || 'Villes sacrées, traditions vivantes et rencontres inspirantes, au fil du fleuve.'}
                </p>
              </div>
              <div
                className="iv-culture-grid"
                style={cultureTheme.grid ? {
                  ...(cultureTheme.grid.display ? { display: cultureTheme.grid.display } : {}),
                  ...(cultureTheme.grid.gridTemplateColumns ? { gridTemplateColumns: cultureTheme.grid.gridTemplateColumns } : {}),
                  ...(cultureTheme.grid.gap ? { gap: cultureTheme.grid.gap } : {})
                } : undefined}
              >
                {cultureTrips.map((trip, cardIndex) => {
                  const cardTheme = cultureTheme.cards?.[cardIndex] || {};
                  return (
                    <a
                      className="iv-culture-card"
                      href={trip.href}
                      key={trip.href}
                      style={{
                        ...(regionsThemeData?.card ? {
                          ...(regionsThemeData.card.backgroundColor ? { backgroundColor: regionsThemeData.card.backgroundColor } : {}),
                          ...(regionsThemeData.card.borderRadius ? { borderRadius: regionsThemeData.card.borderRadius } : {}),
                          ...(regionsThemeData.card.border ? { border: regionsThemeData.card.border } : {})
                        } : {}),
                        ...(cardTheme.container ? {
                          ...(cardTheme.container.backgroundColor ? { backgroundColor: cardTheme.container.backgroundColor } : {}),
                          ...(cardTheme.container.height ? { height: cardTheme.container.height } : {}),
                          ...(cardTheme.container.border ? { border: cardTheme.container.border } : {}),
                          ...(cardTheme.container.borderRadius ? { borderRadius: cardTheme.container.borderRadius } : {}),
                          ...(cardTheme.container.boxShadow ? { boxShadow: cardTheme.container.boxShadow } : {}),
                          ...(cardTheme.container.padding ? { padding: cardTheme.container.padding } : {}),
                          ...(cardTheme.container.margin ? { margin: cardTheme.container.margin } : {})
                        } : {})
                      }}
                    >
                      <img
                        src={trip.image}
                        srcSet={`${trip.image} 960w`}
                        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 45vw, 27vw"
                        alt={trip.title}
                        width={trip.width}
                        height={trip.height}
                        loading="lazy"
                        decoding="async"
                        style={cardTheme.image ? {
                          ...(cardTheme.image.width ? { width: cardTheme.image.width } : {}),
                          ...(cardTheme.image.height ? { height: cardTheme.image.height } : {}),
                          ...(cardTheme.image.objectFit ? { objectFit: cardTheme.image.objectFit } : {}),
                          ...(cardTheme.image.objectPosition ? { objectPosition: cardTheme.image.objectPosition } : {}),
                          ...(cardTheme.image.opacity ? { opacity: cardTheme.image.opacity } : {}),
                          ...(cardTheme.image.borderRadius ? { borderRadius: cardTheme.image.borderRadius } : {})
                        } : undefined}
                      />
                      {cardTheme.overlay?.background && (
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: cardTheme.overlay.background,
                            pointerEvents: 'none',
                            zIndex: 0
                          }}
                        />
                      )}
                      <div
                        className="iv-culture-copy"
                        style={cardTheme.copy ? {
                          ...(cardTheme.copy.left ? { left: cardTheme.copy.left } : {}),
                          ...(cardTheme.copy.right ? { right: cardTheme.copy.right } : {}),
                          ...(cardTheme.copy.bottom ? { bottom: cardTheme.copy.bottom } : {})
                        } : undefined}
                      >
                        <p
                          className="iv-culture-eyebrow"
                          style={{
                            ...(regionsThemeData?.cardEyebrow ? {
                              ...(regionsThemeData.cardEyebrow.color ? { color: regionsThemeData.cardEyebrow.color } : {}),
                              ...(regionsThemeData.cardEyebrow.fontSize ? { fontSize: regionsThemeData.cardEyebrow.fontSize } : {}),
                              ...(regionsThemeData.cardEyebrow.letterSpacing ? { letterSpacing: regionsThemeData.cardEyebrow.letterSpacing } : {}),
                              ...(regionsThemeData.cardEyebrow.textTransform ? { textTransform: regionsThemeData.cardEyebrow.textTransform } : {})
                            } : {}),
                            ...(cardTheme.eyebrow ? {
                              ...(cardTheme.eyebrow.color ? { color: cardTheme.eyebrow.color } : {}),
                              ...(cardTheme.eyebrow.fontSize ? { fontSize: cardTheme.eyebrow.fontSize } : {}),
                              ...(cardTheme.eyebrow.fontFamily ? { fontFamily: cardTheme.eyebrow.fontFamily } : {}),
                              ...(cardTheme.eyebrow.fontWeight ? { fontWeight: cardTheme.eyebrow.fontWeight } : {}),
                              ...(cardTheme.eyebrow.lineHeight ? { lineHeight: cardTheme.eyebrow.lineHeight } : {}),
                              ...(cardTheme.eyebrow.letterSpacing ? { letterSpacing: cardTheme.eyebrow.letterSpacing } : {}),
                              ...(cardTheme.eyebrow.textAlign ? { textAlign: cardTheme.eyebrow.textAlign } : {}),
                              ...(cardTheme.eyebrow.margin ? { margin: cardTheme.eyebrow.margin } : {}),
                              ...(cardTheme.eyebrow.padding ? { padding: cardTheme.eyebrow.padding } : {}),
                              ...(cardTheme.eyebrow.textTransform ? { textTransform: cardTheme.eyebrow.textTransform } : {})
                            } : {})
                          }}
                        >
                          {trip.eyebrow}
                        </p>
                        <h3
                          style={{
                            ...(regionsThemeData?.cardTitle ? {
                              ...(regionsThemeData.cardTitle.color ? { color: regionsThemeData.cardTitle.color } : {}),
                              ...(regionsThemeData.cardTitle.fontSize ? { fontSize: regionsThemeData.cardTitle.fontSize } : {}),
                              ...(regionsThemeData.cardTitle.fontFamily ? { fontFamily: regionsThemeData.cardTitle.fontFamily } : {}),
                              ...(regionsThemeData.cardTitle.fontWeight ? { fontWeight: regionsThemeData.cardTitle.fontWeight } : {})
                            } : {}),
                            ...(cardTheme.title ? {
                              ...(cardTheme.title.color ? { color: cardTheme.title.color } : {}),
                              ...(cardTheme.title.fontSize ? { fontSize: cardTheme.title.fontSize } : {}),
                              ...(cardTheme.title.fontFamily ? { fontFamily: cardTheme.title.fontFamily } : {}),
                              ...(cardTheme.title.fontWeight ? { fontWeight: cardTheme.title.fontWeight } : {}),
                              ...(cardTheme.title.lineHeight ? { lineHeight: cardTheme.title.lineHeight } : {}),
                              ...(cardTheme.title.letterSpacing ? { letterSpacing: cardTheme.title.letterSpacing } : {}),
                              ...(cardTheme.title.textAlign ? { textAlign: cardTheme.title.textAlign } : {}),
                              ...(cardTheme.title.margin ? { margin: cardTheme.title.margin } : {}),
                              ...(cardTheme.title.padding ? { padding: cardTheme.title.padding } : {})
                            } : {})
                          }}
                        >
                          {trip.title}
                        </h3>
                        <p
                          className="iv-culture-description"
                          style={{
                            ...(regionsThemeData?.cardDesc ? {
                              ...(regionsThemeData.cardDesc.color ? { color: regionsThemeData.cardDesc.color } : {}),
                              ...(regionsThemeData.cardDesc.fontSize ? { fontSize: regionsThemeData.cardDesc.fontSize } : {}),
                              ...(regionsThemeData.cardDesc.lineHeight ? { lineHeight: regionsThemeData.cardDesc.lineHeight } : {})
                            } : {}),
                            ...(cardTheme.description ? {
                              ...(cardTheme.description.color ? { color: cardTheme.description.color } : {}),
                              ...(cardTheme.description.fontSize ? { fontSize: cardTheme.description.fontSize } : {}),
                              ...(cardTheme.description.fontFamily ? { fontFamily: cardTheme.description.fontFamily } : {}),
                              ...(cardTheme.description.fontWeight ? { fontWeight: cardTheme.description.fontWeight } : {}),
                              ...(cardTheme.description.lineHeight ? { lineHeight: cardTheme.description.lineHeight } : {}),
                              ...(cardTheme.description.letterSpacing ? { letterSpacing: cardTheme.description.letterSpacing } : {}),
                              ...(cardTheme.description.textAlign ? { textAlign: cardTheme.description.textAlign } : {}),
                              ...(cardTheme.description.margin ? { margin: cardTheme.description.margin } : {}),
                              ...(cardTheme.description.padding ? { padding: cardTheme.description.padding } : {})
                            } : {})
                          }}
                        >
                          {trip.description}
                        </p>
                        <span
                          className="iv-culture-link"
                          style={{
                            ...(regionsThemeData?.cardLink ? {
                              ...(regionsThemeData.cardLink.color ? { color: regionsThemeData.cardLink.color, borderColor: regionsThemeData.cardLink.color } : {}),
                              ...(regionsThemeData.cardLink.fontSize ? { fontSize: regionsThemeData.cardLink.fontSize } : {}),
                              ...(regionsThemeData.cardLink.letterSpacing ? { letterSpacing: regionsThemeData.cardLink.letterSpacing } : {}),
                              ...(regionsThemeData.cardLink.textTransform ? { textTransform: regionsThemeData.cardLink.textTransform } : {})
                            } : {}),
                            ...(cardTheme.link ? {
                              ...(cardTheme.link.color ? { color: cardTheme.link.color, borderColor: cardTheme.link.borderColor || cardTheme.link.color } : {}),
                              ...(cardTheme.link.fontSize ? { fontSize: cardTheme.link.fontSize } : {}),
                              ...(cardTheme.link.fontFamily ? { fontFamily: cardTheme.link.fontFamily } : {}),
                              ...(cardTheme.link.fontWeight ? { fontWeight: cardTheme.link.fontWeight } : {}),
                              ...(cardTheme.link.lineHeight ? { lineHeight: cardTheme.link.lineHeight } : {}),
                              ...(cardTheme.link.letterSpacing ? { letterSpacing: cardTheme.link.letterSpacing } : {}),
                              ...(cardTheme.link.textAlign ? { textAlign: cardTheme.link.textAlign } : {}),
                              ...(cardTheme.link.margin ? { margin: cardTheme.link.margin } : {}),
                              ...(cardTheme.link.padding ? { padding: cardTheme.link.padding } : {}),
                              ...(cardTheme.link.textTransform ? { textTransform: cardTheme.link.textTransform } : {}),
                              ...(cardTheme.link.borderBottom ? { borderBottom: cardTheme.link.borderBottom } : {}),
                              ...(cardTheme.link.textDecoration ? { textDecoration: cardTheme.link.textDecoration } : {})
                            } : {})
                          }}
                        >
                          {trip.link || 'Découvrir ce voyage'}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
              <style>{cultureStyles}</style>
            </section>
          );
        })()}

        {(() => {
          const theme = ctaThemeData || ctaData?.theme || cta?.theme || {};
          const sec = theme.section || {};
          const eye = theme.eyebrow || {};
          const head = theme.heading || theme.title || {};
          const desc = theme.description || theme.desc || {};
          const btn = theme.button || {};
          const btnHover = theme.buttonHover || {};

          const sectionStyle = {
            ...(sec.backgroundColor ? { backgroundColor: sec.backgroundColor } : {}),
            ...(sec.color ? { color: sec.color } : {}),
            ...(sec.padding ? { padding: sec.padding } : {}),
            ...(sec.margin ? { margin: sec.margin } : {}),
            ...(sec.width ? { width: sec.width } : {}),
            ...(sec.maxWidth && sec.maxWidth !== 'none' ? { maxWidth: sec.maxWidth } : {}),
            ...(sec.border ? { border: sec.border } : {}),
            ...(sec.borderRadius ? { borderRadius: sec.borderRadius } : {}),
            ...(sec.textAlign ? { textAlign: sec.textAlign } : {})
          };

          const eyebrowStyle = {
            ...(eye.color ? { color: eye.color } : {}),
            ...(eye.fontFamily ? { fontFamily: eye.fontFamily } : {}),
            ...(eye.fontSize ? { fontSize: eye.fontSize } : {}),
            ...(eye.fontWeight ? { fontWeight: eye.fontWeight } : {}),
            ...(eye.lineHeight ? { lineHeight: eye.lineHeight } : {}),
            ...(eye.letterSpacing ? { letterSpacing: eye.letterSpacing } : {}),
            ...(eye.textAlign ? { textAlign: eye.textAlign } : {}),
            ...(eye.margin ? { margin: eye.margin } : {}),
            ...(eye.padding ? { padding: eye.padding } : {}),
            ...(eye.textTransform ? { textTransform: eye.textTransform } : {})
          };

          const headingStyle = {
            ...(head.color ? { color: head.color } : {}),
            ...(head.fontFamily ? { fontFamily: head.fontFamily } : {}),
            ...(head.fontSize ? { fontSize: head.fontSize } : {}),
            ...(head.fontWeight ? { fontWeight: head.fontWeight } : {}),
            ...(head.lineHeight ? { lineHeight: head.lineHeight } : {}),
            ...(head.letterSpacing ? { letterSpacing: head.letterSpacing } : {}),
            ...(head.textAlign ? { textAlign: head.textAlign } : {}),
            ...(head.margin ? { margin: head.margin } : {}),
            ...(head.padding ? { padding: head.padding } : {})
          };

          const descStyle = {
            ...(desc.color ? { color: desc.color } : {}),
            ...(desc.fontFamily ? { fontFamily: desc.fontFamily } : {}),
            ...(desc.fontSize ? { fontSize: desc.fontSize } : {}),
            ...(desc.fontWeight ? { fontWeight: desc.fontWeight } : {}),
            ...(desc.lineHeight ? { lineHeight: desc.lineHeight } : {}),
            ...(desc.letterSpacing ? { letterSpacing: desc.letterSpacing } : {}),
            ...(desc.textAlign ? { textAlign: desc.textAlign } : {}),
            ...(desc.margin ? { margin: desc.margin } : {}),
            ...(desc.padding ? { padding: desc.padding } : {}),
            ...(desc.maxWidth ? { maxWidth: desc.maxWidth } : {})
          };

          const btnStyle = {
            ...(btn.color ? { color: btn.color } : {}),
            ...(btn.backgroundColor ? { backgroundColor: btn.backgroundColor } : {}),
            ...(btn.fontFamily ? { fontFamily: btn.fontFamily } : {}),
            ...(btn.fontSize ? { fontSize: btn.fontSize } : {}),
            ...(btn.fontWeight ? { fontWeight: btn.fontWeight } : {}),
            ...(btn.lineHeight ? { lineHeight: btn.lineHeight } : {}),
            ...(btn.letterSpacing ? { letterSpacing: btn.letterSpacing } : {}),
            ...(btn.textAlign ? { textAlign: btn.textAlign } : {}),
            ...(btn.padding ? { padding: btn.padding } : {}),
            ...(btn.margin ? { margin: btn.margin } : {}),
            ...(btn.border ? { border: btn.border } : {}),
            ...(btn.borderRadius ? { borderRadius: btn.borderRadius } : {}),
            ...(btn.textDecoration ? { textDecoration: btn.textDecoration } : {}),
            ...(btn.display ? { display: btn.display } : {})
          };

          const hasBtnHover = btnHover && Object.keys(btnHover).length > 0;
          const hoverCss = hasBtnHover ? `
            .page-cta .button.gold:hover {
              ${btnHover.color ? `color: ${btnHover.color} !important;` : ''}
              ${btnHover.backgroundColor ? `background-color: ${btnHover.backgroundColor} !important;` : ''}
              ${btnHover.borderColor ? `border-color: ${btnHover.borderColor} !important;` : ''}
              ${btnHover.boxShadow ? `box-shadow: ${btnHover.boxShadow} !important;` : ''}
            }
          ` : '';

          return (
            <section className="page-cta section" style={Object.keys(sectionStyle).length > 0 ? sectionStyle : undefined}>
              {hoverCss && <style>{hoverCss}</style>}
              <p className="eyebrow" style={Object.keys(eyebrowStyle).length > 0 ? eyebrowStyle : undefined}>
                {cta.eyebrow || 'IMAGINONS LA SUITE ENSEMBLE'}
              </p>
              <h2 style={Object.keys(headingStyle).length > 0 ? headingStyle : undefined}>
                {cta.title || 'Votre histoire reste à écrire.'}
              </h2>
              <p style={Object.keys(descStyle).length > 0 ? descStyle : undefined}>
                {cta.description || 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.'}
              </p>
              <a
                className="button gold"
                href={cta.buttonLink || '/creer-mon-voyage'}
                style={Object.keys(btnStyle).length > 0 ? btnStyle : undefined}
              >
                {cta.buttonText || 'PARLONS DE VOTRE VOYAGE'}
              </a>
            </section>
          );
        })()}

        {(() => {
          const theme = whyThemeData || whyData?.theme || why?.theme || {};
          const sec = theme.section || {};
          const header = theme.header || {};
          const eye = theme.eyebrow || {};
          const heading = theme.heading || {};
          const highlight = theme.highlight || {};
          const teamLink = theme.teamLink || {};
          const teamLinkHover = theme.teamLinkHover || {};
          const grid = theme.grid || {};
          const cardsTheme = theme.cards || {};

          const sectionStyle = {
            ...(sec.backgroundColor ? { backgroundColor: sec.backgroundColor } : {}),
            ...(sec.padding ? { padding: sec.padding } : {}),
            ...(sec.margin ? { margin: sec.margin } : {}),
            ...(sec.border ? { border: sec.border } : {}),
            ...(sec.borderTop ? { borderTop: sec.borderTop } : {}),
            ...(sec.borderBottom ? { borderBottom: sec.borderBottom } : {}),
            ...(sec.borderRadius ? { borderRadius: sec.borderRadius } : {})
          };

          const headerStyle = {
            ...(header.display ? { display: header.display } : {}),
            ...(header.alignItems ? { alignItems: header.alignItems } : {}),
            ...(header.justifyContent ? { justifyContent: header.justifyContent } : {}),
            ...(header.gap ? { gap: header.gap } : {}),
            ...(header.margin ? { margin: header.margin } : {}),
            ...(header.padding ? { padding: header.padding } : {})
          };

          const eyebrowStyle = {
            ...(eye.color ? { color: eye.color } : {}),
            ...(eye.fontFamily ? { fontFamily: eye.fontFamily } : {}),
            ...(eye.fontSize ? { fontSize: eye.fontSize } : {}),
            ...(eye.fontWeight ? { fontWeight: eye.fontWeight } : {}),
            ...(eye.lineHeight ? { lineHeight: eye.lineHeight } : {}),
            ...(eye.letterSpacing ? { letterSpacing: eye.letterSpacing } : {}),
            ...(eye.textAlign ? { textAlign: eye.textAlign } : {}),
            ...(eye.margin ? { margin: eye.margin } : {}),
            ...(eye.padding ? { padding: eye.padding } : {}),
            ...(eye.textTransform ? { textTransform: eye.textTransform } : {})
          };

          const headingStyle = {
            ...(heading.color ? { color: heading.color } : {}),
            ...(heading.fontFamily ? { fontFamily: heading.fontFamily } : {}),
            ...(heading.fontSize ? { fontSize: heading.fontSize } : {}),
            ...(heading.fontWeight ? { fontWeight: heading.fontWeight } : {}),
            ...(heading.lineHeight ? { lineHeight: heading.lineHeight } : {}),
            ...(heading.letterSpacing ? { letterSpacing: heading.letterSpacing } : {}),
            ...(heading.textAlign ? { textAlign: heading.textAlign } : {}),
            ...(heading.margin ? { margin: heading.margin } : {}),
            ...(heading.padding ? { padding: heading.padding } : {})
          };

          const highlightStyle = {
            ...(highlight.color ? { color: highlight.color } : {}),
            ...(highlight.fontFamily ? { fontFamily: highlight.fontFamily } : {}),
            ...(highlight.fontSize && highlight.fontSize !== 'inherit' ? { fontSize: highlight.fontSize } : {}),
            ...(highlight.fontWeight ? { fontWeight: highlight.fontWeight } : {}),
            ...(highlight.lineHeight ? { lineHeight: highlight.lineHeight } : {}),
            ...(highlight.letterSpacing ? { letterSpacing: highlight.letterSpacing } : {}),
            ...(highlight.fontStyle ? { fontStyle: highlight.fontStyle } : {})
          };

          const teamLinkStyle = {
            ...(teamLink.color ? { color: teamLink.color } : {}),
            ...(teamLink.fontFamily ? { fontFamily: teamLink.fontFamily } : {}),
            ...(teamLink.fontSize ? { fontSize: teamLink.fontSize } : {}),
            ...(teamLink.fontWeight ? { fontWeight: teamLink.fontWeight } : {}),
            ...(teamLink.lineHeight ? { lineHeight: teamLink.lineHeight } : {}),
            ...(teamLink.letterSpacing ? { letterSpacing: teamLink.letterSpacing } : {}),
            ...(teamLink.textAlign ? { textAlign: teamLink.textAlign } : {}),
            ...(teamLink.margin ? { margin: teamLink.margin } : {}),
            ...(teamLink.padding ? { padding: teamLink.padding } : {}),
            ...(teamLink.textDecoration ? { textDecoration: teamLink.textDecoration } : {}),
            ...(teamLink.textUnderlineOffset ? { textUnderlineOffset: teamLink.textUnderlineOffset } : {})
          };

          const hasTeamLinkHover = teamLinkHover && Object.keys(teamLinkHover).length > 0;
          const hoverCss = hasTeamLinkHover ? `
            .why-indeora .why-heading .text-link:hover {
              ${teamLinkHover.color ? `color: ${teamLinkHover.color} !important;` : ''}
              ${teamLinkHover.backgroundColor ? `background-color: ${teamLinkHover.backgroundColor} !important;` : ''}
              ${teamLinkHover.borderColor ? `border-color: ${teamLinkHover.borderColor} !important;` : ''}
            }
          ` : '';

          const gridStyle = {
            ...(grid.display ? { display: grid.display } : {}),
            ...(grid.gridTemplateColumns ? { gridTemplateColumns: grid.gridTemplateColumns } : {}),
            ...(grid.gap ? { gap: grid.gap } : {}),
            ...(grid.margin ? { margin: grid.margin } : {}),
            ...(grid.padding ? { padding: grid.padding } : {})
          };

          return (
            <section
              className="why-indeora section"
              aria-label="Pourquoi voyager avec Indeora"
              style={Object.keys(sectionStyle).length > 0 ? sectionStyle : undefined}
            >
              {hoverCss && <style>{hoverCss}</style>}
              <div className="why-heading" style={Object.keys(headerStyle).length > 0 ? headerStyle : undefined}>
                <div>
                  <p className="eyebrow" style={Object.keys(eyebrowStyle).length > 0 ? eyebrowStyle : undefined}>
                    {why.eyebrow || 'L’ATTENTION INDEORA'}
                  </p>
                  <h2 style={Object.keys(headingStyle).length > 0 ? headingStyle : undefined}>
                    {why.title || 'Pourquoi voyager '}
                    <em style={Object.keys(highlightStyle).length > 0 ? highlightStyle : undefined}>
                      {why.titleHighlight || 'avec Indeora ?'}
                    </em>
                  </h2>
                </div>
                <a
                  className="text-link"
                  href={why.linkUrl || '/a-propos'}
                  style={Object.keys(teamLinkStyle).length > 0 ? teamLinkStyle : undefined}
                >
                  {why.linkText || 'Rencontrer notre équipe →'}
                </a>
              </div>

              <div className="why-grid" style={Object.keys(gridStyle).length > 0 ? gridStyle : undefined}>
                {whyCards.map((card, idx) => {
                  const cardTheme = cardsTheme?.[idx] || cardsTheme?.[String(idx)] || {};
                  const cContainer = cardTheme.container || {};
                  const cTitle = cardTheme.title || {};
                  const cDesc = cardTheme.description || {};

                  const containerStyle = {
                    ...(cContainer.backgroundColor ? { backgroundColor: cContainer.backgroundColor } : {}),
                    ...(cContainer.color ? { color: cContainer.color } : {}),
                    ...(cContainer.padding ? { padding: cContainer.padding } : {}),
                    ...(cContainer.margin ? { margin: cContainer.margin } : {}),
                    ...(cContainer.border ? { border: cContainer.border } : {}),
                    ...(cContainer.borderRadius ? { borderRadius: cContainer.borderRadius } : {}),
                    ...(cContainer.textAlign ? { textAlign: cContainer.textAlign } : {}),
                    ...(cContainer.boxShadow ? { boxShadow: cContainer.boxShadow } : {})
                  };

                  const titleStyle = {
                    ...(cTitle.color ? { color: cTitle.color } : {}),
                    ...(cTitle.fontFamily ? { fontFamily: cTitle.fontFamily } : {}),
                    ...(cTitle.fontSize ? { fontSize: cTitle.fontSize } : {}),
                    ...(cTitle.fontWeight ? { fontWeight: cTitle.fontWeight } : {}),
                    ...(cTitle.lineHeight ? { lineHeight: cTitle.lineHeight } : {}),
                    ...(cTitle.letterSpacing ? { letterSpacing: cTitle.letterSpacing } : {}),
                    ...(cTitle.textAlign ? { textAlign: cTitle.textAlign } : {}),
                    ...(cTitle.margin ? { margin: cTitle.margin } : {}),
                    ...(cTitle.padding ? { padding: cTitle.padding } : {})
                  };

                  const descStyle = {
                    ...(cDesc.color ? { color: cDesc.color } : {}),
                    ...(cDesc.fontFamily ? { fontFamily: cDesc.fontFamily } : {}),
                    ...(cDesc.fontSize ? { fontSize: cDesc.fontSize } : {}),
                    ...(cDesc.fontWeight ? { fontWeight: cDesc.fontWeight } : {}),
                    ...(cDesc.lineHeight ? { lineHeight: cDesc.lineHeight } : {}),
                    ...(cDesc.letterSpacing ? { letterSpacing: cDesc.letterSpacing } : {}),
                    ...(cDesc.textAlign ? { textAlign: cDesc.textAlign } : {}),
                    ...(cDesc.margin ? { margin: cDesc.margin } : {}),
                    ...(cDesc.padding ? { padding: cDesc.padding } : {})
                  };

                  const defaultIcons = [
                    '/why-icon-local.svg',
                    '/why-icon-tailored.svg',
                    '/why-icon-guides.svg',
                    '/why-icon-assistance.svg'
                  ];
                  const iconSrc = card.icon || defaultIcons[idx % 4];

                  return (
                    <article
                      key={idx}
                      style={Object.keys(containerStyle).length > 0 ? containerStyle : undefined}
                    >
                      {iconSrc ? (
                        <img
                          src={iconSrc}
                          alt={card.title || `Pilier ${idx + 1}`}
                          className="why-card-icon"
                          style={{
                            width: '48px',
                            height: '48px',
                            margin: '0 auto 16px',
                            display: 'block',
                            objectFit: 'contain'
                          }}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const fallback = e.currentTarget.nextElementSibling;
                            if (fallback) fallback.style.display = 'block';
                          }}
                        />
                      ) : null}
                      <span
                        className={`why-illustration why-illustration-${(idx % 4) + 1}`}
                        aria-hidden="true"
                        style={{ display: iconSrc ? 'none' : 'block' }}
                      ></span>
                      <h3 style={Object.keys(titleStyle).length > 0 ? titleStyle : undefined}>{card.title}</h3>
                      <p style={Object.keys(descStyle).length > 0 ? descStyle : undefined}>{card.description}</p>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })()}

      </main>

      <footer {...{ className: "refined-footer" }}>

        <div {...{ className: "footer-columns" }}>

          <div {...{ className: "footer-story" }}>

            <span {...{ className: "footer-rule" }}></span>

            <h2>{"Votre passage vers l’Inde"}</h2>

            <p>

              {"Voyages sur mesure en Inde,"}

              <br />

              {"imaginés par une équipe locale"}

              <br />

              {"francophone."}

            </p>

            <a {...{ className: "footer-brand", href: "index.html" }}>

              <img

                {...{

                  src: "indeora-logo-lossless.webp",

                  alt: "Indeora Voyages · Voyage autrement",

                  width: "6276",

                  height: "2779",

                  decoding: "async",

                }}

              />

            </a>

            <nav

              {...{

                className: "footer-social",

                "aria-label": "Réseaux sociaux",

              }}

            >

              <a

                {...{

                  href: "https://www.facebook.com/media/set/?vanity=indeoravoyages&set=a.2006487319457629",

                  target: "_blank",

                  rel: "noopener noreferrer",

                  "aria-label": "Indeora Voyages sur Facebook",

                }}

              >

                <img

                  {...{

                    src: "brand-facebook.svg",

                    alt: "Facebook",

                    width: "24",

                    height: "24",

                    loading: "lazy",

                  }}

                />

              </a>

              <a

                {...{

                  href: "https://www.instagram.com/indeoravoyages/",

                  target: "_blank",

                  rel: "noopener noreferrer",

                  "aria-label": "Indeora Voyages sur Instagram",

                }}

              >

                <img

                  {...{

                    src: "brand-instagram.svg",

                    alt: "Instagram",

                    width: "24",

                    height: "24",

                    loading: "lazy",

                  }}

                />

              </a>

            </nav>

          </div>

          <nav {...{ "aria-label": "Voyages et destinations" }}>

            <h3>{"Explorer"}</h3>

            <a {...{ href: "destinations.html" }}>{"Nos destinations"}</a>

            <a {...{ href: "voyages.html" }}>{"La collection"}</a>

            <a {...{ href: "inspirations.html" }}>

              {"Inspirations & festivals"}

            </a>

            <a {...{ href: "voyage-sur-mesure.html" }}>{"Voyage sur mesure"}</a>

            <a {...{ href: "yoga-ayurveda.html" }}>{"Yoga & Ayurveda"}</a>

            <a {...{ href: "esprit-indeora.html" }}>{"L’esprit Indeora"}</a>

          </nav>

          <nav {...{ "aria-label": "Agence et préparation" }}>

            <h3>{"Préparer votre voyage"}</h3>

            <a {...{ href: "a-propos.html" }}>{"Qui sommes-nous ?"}</a>

            <a {...{ href: "experiences.html" }}>{"Notre façon de voyager"}</a>

            <a {...{ href: "conseils-pratiques.html" }}>

              {"Conseils pratiques"}

            </a>

            <a {...{ href: "conditions-de-voyage.html" }}>

              {"Conditions de voyage"}

            </a>

            <a {...{ href: "faq.html" }}>{"Questions fréquentes"}</a>

            <a {...{ href: "plan-du-site.html" }}>{"Toutes les pages"}</a>

          </nav>

          <div {...{ className: "footer-contact" }}>

            <h3>{"Parlons de votre projet"}</h3>

            <p>

              {"France & Inde"}

              <br />

              {"Des échanges en français,"}

              <br />

              {"une équipe sur le terrain."}

            </p>

            <a

              {...{

                className: "text-link",

                href: "mailto:bonjour@indeoravoyages.com",

              }}

            >

              {"ÉCRIRE À NOTRE ÉQUIPE"}

            </a>

            <a

              {...{

                className: "footer-email",

                href: "mailto:bonjour@indeoravoyages.com",

              }}

            >

              {"bonjour@indeoravoyages.com"}

            </a>

            <div {...{ className: "footer-phones" }}>

              <a {...{ href: "https://wa.me/919351421959" }}>

                {"Vishnu · Inde"}

                <br />

                <strong>{"+91 93514 21959"}</strong>

              </a>

              <a {...{ href: "https://wa.me/33754376640" }}>

                {"Xavier · France"}

                <br />

                <strong>{"+33 7 54 37 66 40"}</strong>

              </a>

              <a {...{ href: "mailto:xavier@indeoravoyages.com" }}>

                {"xavier@indeoravoyages.com"}

              </a>

            </div>

          </div>

        </div>

        <div

          {...{

            className: "recognition-row",

            "aria-label": "Organismes et programmes",

          }}

        >

          <div {...{ className: "recognition-logos" }}>

            <img

              {...{

                src: "logo-tids.png",

                alt: "IATA TIDS",

                loading: "lazy",

                width: "180",

                height: "180",

                decoding: "async",

              }}

            />

            <img

              {...{

                src: "logo-msme.png",

                alt: "MSME",

                loading: "lazy",

                width: "180",

                height: "180",

                decoding: "async",

              }}

            />

            <img

              {...{

                src: "logo-startup.png",

                alt: "Startup India",

                loading: "lazy",

                width: "180",

                height: "180",

                decoding: "async",

              }}

            />

          </div>

          <a {...{ className: "recognition-back-top", href: "#page-top" }}>

            {"Retour en haut"}

          </a>

        </div>

        <div {...{ className: "footer-bottom" }}>

          <div {...{ className: "footer-meta" }}>

            <p>

              {"© 2026 Indeora Voyages Private Limited · Tous droits réservés"}

            </p>

            <a

              {...{

                href: "https://www.indeoravoyages.com",

                target: "_blank",

                rel: "noopener",

              }}

            >

              {"indeoravoyages.com"}

            </a>

            <span>{"FR · Français"}</span>

          </div>

          <nav

            {...{

              className: "footer-legal-nav",

              "aria-label": "Informations et liens légaux",

            }}

          >

            <a {...{ href: "plan-du-site.html" }}>{"Plan du site"}</a>

            <a {...{ href: "conditions-de-voyage.html" }}>

              {"Conditions de vente"}

            </a>

            <a {...{ href: "cookies.html" }}>{"Cookies"}</a>

            <a {...{ href: "mentions-legales-cgu.html" }}>

              {"Mentions légales & CGU"}

            </a>

            <button {...{ type: "button", className: "cookie-settings-link" }}>

              {"Préférences cookies"}

            </button>

          </nav>

        </div>

        <details {...{ className: "credits" }}>

          <summary>{"Crédits photographiques"}</summary>

          <p>

            {

              "Portraits, visuels yoga et carte : repris du site Indeora Voyages fourni comme référence. Visuels illustratifs pour les séjours de bien-être."

            }

          </p>

          <p>

            {"Photographies additionnelles recadrées : Ladakh, "}

            <a

              {...{

                href: "https://commons.wikimedia.org/wiki/File:Thiksey_Monastery,_Ladakh,_India_(2011).jpg",

              }}

            >

              {"Siddharthguj"}

            </a>

            {", "}

            <a {...{ href: "https://creativecommons.org/licenses/by/3.0/" }}>

              {"CC BY 3.0"}

            </a>

            {" ; Varanasi, "}

            <a

              {...{

                href: "https://commons.wikimedia.org/wiki/File:Varanasi_ghats_from_opposite_bank_of_Ganges.jpg",

              }}

            >

              {"neverbutterfly"}

            </a>

            {", "}

            <a {...{ href: "https://creativecommons.org/licenses/by/2.0/" }}>

              {"CC BY 2.0"}

            </a>

            {" ; Holi, "}

            <a

              {...{

                href: "https://commons.wikimedia.org/wiki/File:Holi_festival%E2%80%94colors,_joy,_and_the_spirit_of_togetherness.jpg",

              }}

            >

              {"Imghosh anjan"}

            </a>

            {", "}

            <a {...{ href: "https://creativecommons.org/licenses/by-sa/4.0/" }}>

              {"CC BY-SA 4.0"}

            </a>

            {"."}

          </p>

          <p>

            {

              "Visuels de référence extraits de la capture et de l’enregistrement fournis. Taj Mahal : "

            }

            <a

              {...{

                href: "https://commons.wikimedia.org/wiki/File:Taj_Mahal_from_Mehtab_Bagh_3.jpg",

              }}

            >

              {"Rangan Datta Wiki"}

            </a>

            {", "}

            <a {...{ href: "https://creativecommons.org/licenses/by-sa/4.0/" }}>

              {"CC BY-SA 4.0"}

            </a>

            {". Jaipur : "}

            <a

              {...{

                href: "https://commons.wikimedia.org/wiki/File:Hawa_Mahal_east_facade_(14-07-2022).jpg",

              }}

            >

              {"Chainwit."}

            </a>

            {", CC BY-SA 4.0. Kerala : "}

            <a

              {...{

                href: "https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_River,_India.jpg",

              }}

            >

              {"Vyacheslav Argenberg"}

            </a>

            {", "}

            <a {...{ href: "https://creativecommons.org/licenses/by/4.0/" }}>

              {"CC BY 4.0"}

            </a>

            {". Cadrages adaptés."}

          </p>

        </details>

      </footer>

      <a {...{ className: "floating-contact", href: "creer-mon-voyage.html" }}>

        <span>{"Votre voyage commence ici"}</span>

        <strong>{"PARLONS-EN"}</strong>

      </a>

    </>

  );

}

const collectionStyles = "\n.iv-collection{background:#2e3534;color:#fff;width:100%;padding:0;margin:0;overflow:hidden;font-family:\"DM Sans\",sans-serif}\n.iv-collection .iv-filter-bar{height:110px;border-bottom:1px solid rgba(204,172,106,.2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px}\n.iv-collection .iv-filters{display:flex;justify-content:center;gap:26px;flex-wrap:wrap}\n.iv-collection .iv-filters button{appearance:none;background:transparent;border:0;padding:0;color:#fff;font:600 11px \"DM Sans\",sans-serif;text-decoration:underline;text-underline-offset:5px;cursor:pointer;box-shadow:none;border-radius:0}\n.iv-collection .iv-filters button[aria-pressed=\"true\"]{color:#c9aa70}\n.iv-collection .iv-filter-caption{margin:0;font-size:9px;font-weight:600;color:#fff}\n.iv-collection .iv-gallery{display:flex;gap:38px;padding:34px 0 34px 7vw;align-items:center}\n.iv-collection .iv-gallery-intro{flex:0 0 250px;padding:0}\n.iv-collection .iv-intro-eyebrow{font-size:9px;letter-spacing:1.3px;color:#c9aa70;margin:0 0 23px}\n.iv-collection .iv-gallery-intro h2{font:400 36px/1.13 \"Playfair Display\",serif;letter-spacing:-1px;color:#fff;margin:0 0 22px}\n.iv-collection .iv-gallery-intro h2 em{color:#c9aa70;font-weight:400}\n.iv-collection .iv-intro-description{font-size:12px;line-height:1.8;margin:0 0 24px;color:#fff}\n.iv-collection .iv-arrows{display:flex;gap:9px}\n.iv-collection .iv-arrows button{display:grid;place-items:center;width:36px;height:36px;border:1px solid #806e48;border-radius:50%;background:transparent;color:#c9aa70;font-size:23px;line-height:1;padding:0;text-decoration:none;cursor:pointer;box-shadow:none}\n.iv-collection .iv-arrows button:disabled{opacity:.3;cursor:default}\n.iv-collection .iv-counter{font-size:10px;color:#c9aa70;letter-spacing:1px;margin:16px 0 0}\n.iv-collection .iv-track{display:flex;flex:1;min-width:0;gap:18px;overflow-x:auto;padding:0 0 19px;scrollbar-color:#c5aa72 #2e3534;scrollbar-width:auto;overscroll-behavior-x:contain}\n.iv-collection .iv-track::-webkit-scrollbar{height:9px}\n.iv-collection .iv-track::-webkit-scrollbar-track{background:#2e3534}\n.iv-collection .iv-track::-webkit-scrollbar-thumb{background:#c5aa72;border-radius:8px}\n.iv-collection .iv-track::-webkit-scrollbar-button:single-button{display:block;width:18px;background:#2e3534}\n.iv-collection .iv-trip{position:relative;flex:0 0 292px;height:428px;display:block;overflow:hidden;border-bottom:1px solid #ddd;color:#fff;text-decoration:none;background:#2e3534}\n.iv-collection .iv-trip img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}\n.iv-collection .iv-trip::after{content:\"\";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(46,53,52,0) 12%,rgba(46,53,52,.2) 36%,rgba(46,53,52,.83) 75%,rgba(46,53,52,.98) 100%)}\n.iv-collection .iv-trip-copy{position:absolute;bottom:32px;left:20px;right:20px;z-index:1}\n.iv-collection .iv-trip-eyebrow{font-size:9px;font-weight:500;letter-spacing:.7px;line-height:1.5;text-transform:uppercase;color:#c9aa70;margin:0 0 18px}\n.iv-collection .iv-trip h3{font:400 25px/1.1 \"Playfair Display\",serif;letter-spacing:-.7px;color:#fff;margin:0 0 16px}\n.iv-collection .iv-trip-description{font-size:11px;font-weight:500;line-height:1.85;color:#fff;margin:0 0 24px}\n.iv-collection .iv-trip-link{font-size:9px;letter-spacing:.25px;text-transform:uppercase;color:#c9aa70;text-decoration:underline;text-underline-offset:5px}\n.iv-collection .iv-trip-hover{position:absolute;right:8px;top:8px;z-index:2;background:#2e3534;border-radius:50%;width:20px;height:20px;display:grid;place-items:center;font-size:12px;color:#c9aa70;opacity:0}\n.iv-collection .iv-trip:hover .iv-trip-hover,.iv-collection .iv-trip:focus-visible .iv-trip-hover{opacity:1}\n@media(max-width:900px){.iv-collection .iv-gallery{padding-left:24px;gap:24px}.iv-collection .iv-gallery-intro{flex-basis:220px}}\n@media(max-width:600px){.iv-collection .iv-filter-bar{height:auto;min-height:110px;padding:24px 20px;gap:20px}.iv-collection .iv-filters{gap:18px}.iv-collection .iv-gallery{display:block;padding:28px 0 28px 22px}.iv-collection .iv-gallery-intro{padding-right:22px;margin-bottom:28px}.iv-collection .iv-gallery-intro h2{font-size:34px}.iv-collection .iv-intro-description{max-width:300px}.iv-collection .iv-trip{flex-basis:78vw}.iv-collection .iv-track{width:100%}}\n";

const northStyles = "\n.iv-north{box-sizing:border-box;background:#fff;padding:64px 8.3vw 17px;color:#242727;font-family:\"DM Sans\",sans-serif;margin:0;width:100%}\n.iv-north .iv-north-heading{text-align:center;margin:0 0 42px}\n.iv-north .iv-north-heading h2{display:inline-flex;align-items:center;gap:24px;font:400 48px/1.2 \"Playfair Display\",serif;letter-spacing:-1.2px;margin:0 0 20px;color:#242727}\n.iv-north .iv-north-heading h2::after{content:\"\";width:42px;height:1px;background:#c6a86d;display:block}\n.iv-north .iv-north-heading>p{font-size:18px;line-height:1.5;margin:0;color:#50545a;font-weight:500}\n.iv-north .iv-north-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:27px}\n.iv-north .iv-north-card{position:relative;display:block;height:428px;overflow:hidden;color:white;text-decoration:none;background:#303736;border:0;border-radius:0;box-shadow:none}\n.iv-north .iv-north-card>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}\n.iv-north .iv-north-card::after{content:\"\";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)}\n.iv-north .iv-north-copy{position:absolute;left:29px;right:29px;bottom:57px;z-index:1}\n.iv-north .iv-north-eyebrow{color:#c6a86d;text-transform:uppercase;font-size:13px;line-height:1.5;letter-spacing:1px;font-weight:600;margin:0 0 20px}\n.iv-north .iv-north-copy h3{font:400 36px/1.25 \"Playfair Display\",serif;letter-spacing:-.8px;color:#fff;margin:0 0 17px}\n.iv-north .iv-north-description{font-size:16px;line-height:1.9;font-weight:500;color:#fff;margin:0 0 29px}\n.iv-north .iv-north-link{display:inline-block;color:#c6a86d;font-size:13px;line-height:1.5;letter-spacing:.7px;text-transform:uppercase;text-decoration:none;border-bottom:1px solid #c6a86d;padding-bottom:3px}\n@media(max-width:1100px){.iv-north{padding:50px 5vw 25px}.iv-north .iv-north-grid{gap:20px}.iv-north .iv-north-copy{left:22px;right:22px;bottom:35px}.iv-north .iv-north-copy h3{font-size:29px}.iv-north .iv-north-description{font-size:14px}}\n@media(max-width:700px){.iv-north{padding:40px 22px}.iv-north .iv-north-heading h2{font-size:34px;gap:15px}.iv-north .iv-north-heading>p{font-size:15px}.iv-north .iv-north-grid{grid-template-columns:1fr;gap:22px}.iv-north .iv-north-card{height:428px}.iv-north .iv-north-copy h3{font-size:34px}}\n";
const southStyles = "\n.iv-south{box-sizing:border-box;background:#2e3534;padding:64px 8.3vw 50px;color:#fff;font-family:\"DM Sans\",sans-serif;margin:0;width:100%}\n.iv-south .iv-south-heading{text-align:center;margin:0 0 42px}\n.iv-south .iv-south-heading h2{display:inline-flex;align-items:center;gap:24px;font:400 48px/1.2 \"Playfair Display\",serif;letter-spacing:-1.2px;margin:0 0 20px;color:#fff}\n.iv-south .iv-south-heading h2::after{content:\"\";width:42px;height:1px;background:#c6a86d;display:block}\n.iv-south .iv-south-heading>p{font-size:18px;line-height:1.5;margin:0;color:#e0e0e0;font-weight:500}\n.iv-south .iv-south-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:27px}\n.iv-south .iv-south-card{position:relative;display:block;height:428px;overflow:hidden;color:white;text-decoration:none;background:#303736;border:0;border-radius:0;box-shadow:none}\n.iv-south .iv-south-card>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}\n.iv-south .iv-south-card::after{content:\"\";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)}\n.iv-south .iv-south-copy{position:absolute;left:29px;right:29px;bottom:57px;z-index:1}\n.iv-south .iv-south-eyebrow{color:#c6a86d;text-transform:uppercase;font-size:13px;line-height:1.5;letter-spacing:1px;font-weight:600;margin:0 0 20px}\n.iv-south .iv-south-copy h3{font:400 36px/1.25 \"Playfair Display\",serif;letter-spacing:-.8px;color:#fff;margin:0 0 17px}\n.iv-south .iv-south-description{font-size:16px;line-height:1.9;font-weight:500;color:#fff;margin:0 0 29px}\n.iv-south .iv-south-link{display:inline-block;color:#c6a86d;font-size:13px;line-height:1.5;letter-spacing:.7px;text-transform:uppercase;text-decoration:none;border-bottom:1px solid #c6a86d;padding-bottom:3px}\n@media(max-width:1100px){.iv-south{padding:50px 5vw 25px}.iv-south .iv-south-grid{gap:20px}.iv-south .iv-south-copy{left:22px;right:22px;bottom:35px}.iv-south .iv-south-copy h3{font-size:29px}.iv-south .iv-south-description{font-size:14px}}\n@media(max-width:700px){.iv-south{padding:40px 22px}.iv-south .iv-south-heading h2{font-size:34px;gap:15px}.iv-south .iv-south-heading>p{font-size:15px}.iv-south .iv-south-grid{grid-template-columns:1fr;gap:22px}.iv-south .iv-south-card{height:428px}.iv-south .iv-south-copy h3{font-size:34px}}\n";
const mountainStyles = "\n.iv-mountain{box-sizing:border-box;background:#fff;padding:64px 8.3vw 17px;color:#242727;font-family:\"DM Sans\",sans-serif;margin:0;width:100%}\n.iv-mountain .iv-mountain-heading{text-align:center;margin:0 0 42px}\n.iv-mountain .iv-mountain-heading h2{display:inline-flex;align-items:center;gap:24px;font:400 48px/1.2 \"Playfair Display\",serif;letter-spacing:-1.2px;margin:0 0 20px;color:#242727}\n.iv-mountain .iv-mountain-heading h2::after{content:\"\";width:42px;height:1px;background:#c6a86d;display:block}\n.iv-mountain .iv-mountain-heading>p{font-size:18px;line-height:1.5;margin:0;color:#50545a;font-weight:500}\n.iv-mountain .iv-mountain-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:27px}\n.iv-mountain .iv-mountain-card{position:relative;display:block;height:428px;overflow:hidden;color:white;text-decoration:none;background:#303736;border:0;border-radius:0;box-shadow:none}\n.iv-mountain .iv-mountain-card>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}\n.iv-mountain .iv-mountain-card::after{content:\"\";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)}\n.iv-mountain .iv-mountain-copy{position:absolute;left:29px;right:29px;bottom:57px;z-index:1}\n.iv-mountain .iv-mountain-eyebrow{color:#c6a86d;text-transform:uppercase;font-size:13px;line-height:1.5;letter-spacing:1px;font-weight:600;margin:0 0 20px}\n.iv-mountain .iv-mountain-copy h3{font:400 36px/1.25 \"Playfair Display\",serif;letter-spacing:-.8px;color:#fff;margin:0 0 17px}\n.iv-mountain .iv-mountain-description{font-size:16px;line-height:1.9;font-weight:500;color:#fff;margin:0 0 29px}\n.iv-mountain .iv-mountain-link{display:inline-block;color:#c6a86d;font-size:13px;line-height:1.5;letter-spacing:.7px;text-transform:uppercase;text-decoration:none;border-bottom:1px solid #c6a86d;padding-bottom:3px}\n@media(max-width:1100px){.iv-mountain{padding:50px 5vw 25px}.iv-mountain .iv-mountain-grid{gap:20px}.iv-mountain .iv-mountain-copy{left:22px;right:22px;bottom:35px}.iv-mountain .iv-mountain-copy h3{font-size:29px}.iv-mountain .iv-mountain-description{font-size:14px}}\n@media(max-width:700px){.iv-mountain{padding:40px 22px}.iv-mountain .iv-mountain-heading h2{font-size:34px;gap:15px}.iv-mountain .iv-mountain-heading>p{font-size:15px}.iv-mountain .iv-mountain-grid{grid-template-columns:1fr;gap:22px}.iv-mountain .iv-mountain-card{height:428px}.iv-mountain .iv-mountain-copy h3{font-size:34px}}\n";
const cultureStyles = "\n.iv-culture{box-sizing:border-box;background:#2e3534;padding:64px 8.3vw 50px;color:#fff;font-family:\"DM Sans\",sans-serif;margin:0;width:100%}\n.iv-culture .iv-culture-heading{text-align:center;margin:0 0 42px}\n.iv-culture .iv-culture-heading h2{display:inline-flex;align-items:center;gap:24px;font:400 48px/1.2 \"Playfair Display\",serif;letter-spacing:-1.2px;margin:0 0 20px;color:#fff}\n.iv-culture .iv-culture-heading h2::after{content:\"\";width:42px;height:1px;background:#c6a86d;display:block}\n.iv-culture .iv-culture-heading>p{font-size:18px;line-height:1.5;margin:0;color:#e0e0e0;font-weight:500}\n.iv-culture .iv-culture-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:27px}\n.iv-culture .iv-culture-card{position:relative;display:block;height:428px;overflow:hidden;color:white;text-decoration:none;background:#303736;border:0;border-radius:0;box-shadow:none}\n.iv-culture .iv-culture-card>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}\n.iv-culture .iv-culture-card::after{content:\"\";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)}\n.iv-culture .iv-culture-copy{position:absolute;left:29px;right:29px;bottom:57px;z-index:1}\n.iv-culture .iv-culture-eyebrow{color:#c6a86d;text-transform:uppercase;font-size:13px;line-height:1.5;letter-spacing:1px;font-weight:600;margin:0 0 20px}\n.iv-culture .iv-culture-copy h3{font:400 36px/1.25 \"Playfair Display\",serif;letter-spacing:-.8px;color:#fff;margin:0 0 17px}\n.iv-culture .iv-culture-description{font-size:16px;line-height:1.9;font-weight:500;color:#fff;margin:0 0 29px}\n.iv-culture .iv-culture-link{display:inline-block;color:#c6a86d;font-size:13px;line-height:1.5;letter-spacing:.7px;text-transform:uppercase;text-decoration:none;border-bottom:1px solid #c6a86d;padding-bottom:3px}\n@media(max-width:1100px){.iv-culture{padding:50px 5vw 25px}.iv-culture .iv-culture-grid{gap:20px}.iv-culture .iv-culture-copy{left:22px;right:22px;bottom:35px}.iv-culture .iv-culture-copy h3{font-size:29px}.iv-culture .iv-culture-description{font-size:14px}}\n@media(max-width:700px){.iv-culture{padding:40px 22px}.iv-culture .iv-culture-heading h2{font-size:34px;gap:15px}.iv-culture .iv-culture-heading>p{font-size:15px}.iv-culture .iv-culture-grid{grid-template-columns:1fr;gap:22px}.iv-culture .iv-culture-card{height:428px}.iv-culture .iv-culture-copy h3{font-size:34px}}\n";
