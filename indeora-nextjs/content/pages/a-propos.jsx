'use client';

import { useEffect, useRef } from 'react';

export default function Page({
  heroData,
  heroTheme,
  postageData,
  postageTheme,
  navLinks,
  navTheme,
  regionData,
  regionTheme,
  geographieData,
  geographieTheme,
  histoireData,
  histoireTheme,
  lieuxData,
  lieuxTheme,
  tripsHeaderData,
  tripsHeaderTheme,
  saveursData,
  saveursTheme,
  vieLocaleData,
  vieLocaleTheme,
  preparerData,
  preparerTheme,
  reperesData,
  reperesTheme,
  cardsData,
  cardsTheme,
  ctaData,
  ctaTheme,
  whyData,
  whyTheme
}) {
  const getStyleObj = (s) => {
    if (!s) return {};
    const style = {};
    Object.keys(s).forEach((key) => {
      if (s[key] && s[key] !== '') {
        style[key] = s[key];
      }
    });
    return style;
  };

  const defaultLinks = [
    { label: "La région", url: "#comprendre" },
    { label: "Géographie", url: "#geographie" },
    { label: "Histoire", url: "#histoire" },
    { label: "Lieux à visiter", url: "#lieux" },
    { label: "Saveurs", url: "#saveurs" },
    { label: "Vie locale", url: "#vie-locale" },
    { label: "Préparer le voyage", url: "#preparer" },
    { label: "Idées de voyage", url: "#idees-voyage" }
  ];

  const links = navLinks && navLinks.length > 0 ? navLinks : defaultLinks;

  const defaultCards = [
    {
      link: "/ladakh-route",
      image: "/ladakh-opt-960.webp",
      alt: "Vers le Ladakh, par la route",
      eyebrow: "Route de montagne",
      title: "Vers le Ladakh, par la route",
      desc: "Amritsar, Manali et Jispa jusqu’à Leh.",
      linkText: "Découvrir ce voyage"
    },
    {
      link: "/ladakh-essentiel",
      image: "/ladakh-opt-960.webp",
      alt: "Le Ladakh, l’essentiel",
      eyebrow: "Vallées & monastères",
      title: "Le Ladakh, l’essentiel",
      desc: "Leh, Nubra et Pangong, selon les conditions.",
      linkText: "Découvrir ce voyage"
    }
  ];

  const cards = cardsData && cardsData.length > 0 ? cardsData : defaultCards;

  const defaultVieLocale = {
    team_eyebrow: "NOTRE ÉQUIPE · INDEORA VOYAGES",
    team_title: "Une agence\nfranco-indienne.\nUne Inde à vivre.",
    culture_title: "Deux cultures.\nUne même attention.",
    culture_p1: "Nous vivons en Inde. Nous échangeons en français. Nous imaginons votre voyage avec vous.",
    culture_p2: "Indeora Voyages est une agence locale basée au Rajasthan, dédiée aux voyageurs francophones. Notre travail consiste à faire le lien entre vos envies et les réalités du terrain : choisir les régions, accorder les étapes à votre rythme et préparer les détails qui vous permettent de profiter du voyage.",
    culture_p3: "Découvrir l’Inde peut susciter autant d’enthousiasme que de questions. Comment se déplacer ? Quelles distances prévoir ? Avec qui visiter ? Où prendre le temps de s’arrêter ?",
    culture_p4: "Nous vous accompagnons dans ces choix, en français, avec une connaissance vécue du pays. Notre regard franco-indien nous aide à expliquer les différences, à anticiper les besoins et à construire un dialogue simple, dès les premiers échanges.",
    histoire_eyebrow: "NOTRE HISTOIRE",
    histoire_title: "Depuis 2012,\nune histoire de rencontres.",
    histoire_p1: "L’histoire d’Indeora est liée au parcours de Vishnu, qui travaille dans le tourisme depuis 2012. Des années de guidage, de voyages et de rencontres ont nourri une conviction : un itinéraire réussi ne se mesure pas seulement au nombre de lieux visités.",
    histoire_p2: "Il se reconnaît aussi à une conversation, à une découverte inattendue et au sentiment d’avoir trouvé sa place, le temps d’un voyage.",
    histoire_image: "/ladakh-opt-1600.webp",
    histoire_image_alt: "Photographie au Ladakh",
    travail_image: "/state-editorial-rajasthan-960.webp",
    travail_image_alt: "Fort de Mehrangarh à Jodhpur",
    travail_eyebrow: "NOTRE FAÇON DE TRAVAILLER",
    travail_title: "Le sur-mesure\ncommence par l’écoute.",
    travail_intro: "Avant de proposer des étapes, nous cherchons à comprendre votre façon de voyager.",
    travail_p1: "Un premier séjour, un voyage en famille, une envie de nature ou de culture : chaque projet demande des choix différents. Nous ajustons les trajets, les hébergements, les visites et les moments libres autour de ce qui compte pour vous.",
    travail_p2: "Nous vous expliquons aussi les contraintes. Vous pouvez ainsi choisir votre parcours avec des repères clairs.",
    travail_link_text: "Imaginer votre voyage",
    travail_link_url: "/creer-mon-voyage"
  };

  const vl = { ...defaultVieLocale, ...(vieLocaleData || {}) };


  return (
    <>
      <link rel="stylesheet" href={"/style.css"} />
      <link rel="stylesheet" href={"/signature.css"} />
      <link rel="stylesheet" href={"/destination-guide.css"} />
      <link rel="stylesheet" href={"/indeora-chat.css"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/himalaya-ladakh.html#page\", \"url\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/himalaya-ladakh.html\", \"name\": \"Ladakh et Himalaya : histoire, vallées et culture | Indeora\", \"description\": \"Découvrez le Tamil Nadu, le Kerala et le Karnataka : histoire, géographie, villes, temples, backwaters, gastronomie et rencontres locales.\", \"inLanguage\": \"fr\", \"isPartOf\": {\"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/#website\"}, \"keywords\": \"voyage Ladakh, Himalaya indien, culture Ladakh, Leh Nubra Pangong, monastères Ladakh\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Destinations\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/destinations.html\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Inde du Sud\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/himalaya-ladakh.html\"}]}]}" }} />
      <a className={"skip-link"} href={"#main-content"}>
        {"Aller au contenu"}
      </a>
      <main id={"main-content"}>
        <section className={"page-hero"} style={getStyleObj(heroTheme?.section)}>
          <nav className={"hero-breadcrumbs"} aria-label={"Fil d’Ariane"} style={getStyleObj(heroTheme?.breadcrumbs)}>
            <a href={"/"} style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {heroData?.breadcrumbHome || "Accueil"}
            </a>
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {"/"}
            </span>
            <a href={"/destinations"} style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {heroData?.breadcrumbDestinations || "Destinations"}
            </a>
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {"/"}
            </span>
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {heroData?.breadcrumbText || "Himalaya & Ladakh"}
            </span>
          </nav>
          <img
            src={heroData?.image || "/ladakh-opt-1600.webp"}
            alt={heroData?.imageAlt || "L’horizon prend de la hauteur."}
            width={"2048"}
            height={"1149"}
            decoding={"async"}
            fetchPriority={"high"}
            srcSet={`${heroData?.image || "/ladakh-opt-1600.webp"} 1600w`}
            sizes={"100vw"}
            style={getStyleObj(heroTheme?.image)}
          />
          <div style={getStyleObj(heroTheme?.content)}>
            <p className={"eyebrow"} style={getStyleObj(heroTheme?.eyebrow)}>
              {heroData?.eyebrow || "DESTINATION · Ladakh · Himalaya"}
            </p>
            <h1 style={getStyleObj(heroTheme?.title)}>
              {heroData?.title ? (
                heroData.title.includes('\n') ? (
                  heroData.title.split('\n').map((part, idx) => (
                    <span key={idx}>
                      {idx === 0 ? part : <em style={{ color: 'inherit' }}>{part}</em>}
                      {idx < heroData.title.split('\n').length - 1 && <br />}
                    </span>
                  ))
                ) : (
                  heroData.title
                )
              ) : (
                <>
                  {"L’horizon"}
                  <br />
                  <em style={{ color: 'inherit' }}>
                    {"prend de la hauteur."}
                  </em>
                </>
              )}
            </h1>
            <p style={getStyleObj(heroTheme?.desc)}>
              {heroData?.desc || "Grands espaces et monastères invitent à ralentir. Un voyage d’altitude demande du temps, une préparation individuelle et un programme adapté aux conditions."}
            </p>
          </div>
        </section>
        <section className={"postage-strip"} aria-label={"Notre signature"} style={getStyleObj(postageTheme?.section)}>
          <div className={"postage-copy"} style={getStyleObj(postageTheme?.copy)}>
            <p className={"eyebrow"} style={getStyleObj(postageTheme?.eyebrow)}>
              {postageData?.eyebrow || "VOYAGER AUTREMENT"}
            </p>
            <h2 style={getStyleObj(postageTheme?.title)}>
              {postageData?.title || "L’Inde commence là où les itinéraires s’arrêtent."}
            </h2>
            <p style={getStyleObj(postageTheme?.desc)}>
              {postageData?.desc || "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."}
            </p>
          </div>
          <div className={"postage-seal original-indeora-stamp"} aria-hidden={"true"} style={getStyleObj(postageTheme?.seal)}>
          </div>
        </section>
        <nav className={"reading-index destination-guide-index"} aria-label={"Sommaire de la destination"} style={getStyleObj(navTheme?.nav)}>
          {links.map((item, idx) => (
            <a
              key={idx}
              href={item.url || "#"}
              style={getStyleObj(navTheme?.link)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <section className="agency-grid" style={{ width: '100%', overflow: 'hidden', background: '#fff' }}>
          {/* TOP ROW: Split Hero */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '340px' }}>
            {/* LEFT DARK BLOCK */}
            <div style={{ background: '#303637', padding: '52px 60px 48px 10vw', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p
                style={{
                  margin: 0,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '9px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: '#c6a25c',
                }}
              >
                {vl.team_eyebrow || 'NOTRE ÉQUIPE · INDEORA VOYAGES'}
              </p>
              <h1
                style={{
                  margin: '18px 0 0',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(28px, 3.4vw, 44px)',
                  fontWeight: 400,
                  lineHeight: 1.15,
                  letterSpacing: '-0.8px',
                  color: '#fffdf8',
                  whiteSpace: 'pre-line',
                }}
              >
                {vl.team_title || 'Une agence\nfranco-indienne.\nUne Inde à vivre.'}
              </h1>
            </div>

            {/* RIGHT WHITE BLOCK */}
            <div style={{ background: '#ffffff', padding: '36px 8vw 36px 6vw', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h2
                style={{
                  margin: '0 0 16px',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(24px, 2.7vw, 36px)',
                  fontWeight: 400,
                  lineHeight: 1.15,
                  letterSpacing: '-0.5px',
                  color: '#171918',
                  whiteSpace: 'pre-line',
                }}
              >
                {vl.culture_title || 'Deux cultures.\nUne même attention.'}
              </h2>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '11px',
                  lineHeight: 1.75,
                  color: '#252928',
                }}
              >
                {vl.culture_p1 && <p style={{ margin: '0 0 10px' }}>{vl.culture_p1}</p>}
                {vl.culture_p2 && <p style={{ margin: '0 0 10px' }}>{vl.culture_p2}</p>}
                {vl.culture_p3 && <p style={{ margin: '0 0 10px' }}>{vl.culture_p3}</p>}
                {vl.culture_p4 && <p style={{ margin: 0 }}>{vl.culture_p4}</p>}
              </div>
            </div>
          </div>

          {/* BOTTOM ROW: Notre Histoire + Image */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '360px' }}>
            {/* LEFT STORY */}
            <div style={{ background: '#ffffff', padding: '48px 60px 48px 10vw', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p
                style={{
                  margin: 0,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '9px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: '#c3ad84',
                }}
              >
                {vl.histoire_eyebrow || 'NOTRE HISTOIRE'}
              </p>
              <h2
                style={{
                  margin: '16px 0 16px',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(24px, 2.6vw, 34px)',
                  fontWeight: 400,
                  lineHeight: 1.18,
                  letterSpacing: '-0.5px',
                  color: '#191b1a',
                  whiteSpace: 'pre-line',
                }}
              >
                {vl.histoire_title || 'Depuis 2012,\nune histoire de rencontres.'}
              </h2>
              <div
                style={{
                  maxWidth: '380px',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '11px',
                  lineHeight: 1.8,
                  color: '#303534',
                }}
              >
                {vl.histoire_p1 && <p style={{ margin: '0 0 12px' }}>{vl.histoire_p1}</p>}
                {vl.histoire_p2 && <p style={{ margin: 0 }}>{vl.histoire_p2}</p>}
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div style={{ background: '#ffffff', padding: '24px 8vw 36px 0', display: 'flex', alignItems: 'center' }}>
              <img
                src={vl.histoire_image || '/ladakh-opt-1600.webp'}
                alt={vl.histoire_image_alt || 'Photographie au Ladakh'}
                width={1600}
                height={900}
                style={{
                  display: 'block',
                  width: '100%',
                  height: '320px',
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
          </div>
        </section>

        {/* SECTION: NOTRE FAÇON DE TRAVAILLER */}
        <section
          style={{
            width: '100%',
            background: '#ffffff',
            padding: '50px 0 70px 0',
            borderTop: '1px solid #f0f0ee',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0',
              alignItems: 'center',
              width: '100%',
            }}
          >
            {/* LEFT PHOTO (MEHRANGARH FORT) */}
            <div style={{ padding: '0 0 0 10vw' }}>
              <img
                src={vl.travail_image || '/state-editorial-rajasthan-960.webp'}
                alt={vl.travail_image_alt || 'Fort de Mehrangarh à Jodhpur'}
                width={960}
                height={638}
                style={{
                  display: 'block',
                  width: '100%',
                  height: '420px',
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>

            {/* RIGHT TEXT CONTENT */}
            <div
              style={{
                padding: '40px 10vw 40px 6vw',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <p
                style={{
                  margin: '0 0 20px',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '9px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '1.2px',
                  color: '#c3ad84',
                }}
              >
                {vl.travail_eyebrow || 'NOTRE FAÇON DE TRAVAILLER'}
              </p>

              <h2
                style={{
                  margin: '0 0 24px',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(28px, 3.4vw, 42px)',
                  fontWeight: 400,
                  lineHeight: 1.15,
                  letterSpacing: '-0.6px',
                  color: '#1a1c1b',
                  whiteSpace: 'pre-line',
                }}
              >
                {vl.travail_title || 'Le sur-mesure\ncommence par l’écoute.'}
              </h2>

              {vl.travail_intro && (
                <p
                  style={{
                    margin: '0 0 16px',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px',
                    lineHeight: 1.75,
                    color: '#262b2a',
                    fontWeight: 500,
                  }}
                >
                  {vl.travail_intro}
                </p>
              )}

              {vl.travail_p1 && (
                <p
                  style={{
                    margin: '0 0 16px',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px',
                    lineHeight: 1.75,
                    color: '#262b2a',
                  }}
                >
                  {vl.travail_p1}
                </p>
              )}

              {vl.travail_p2 && (
                <p
                  style={{
                    margin: '0 0 24px',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px',
                    lineHeight: 1.75,
                    color: '#262b2a',
                  }}
                >
                  {vl.travail_p2}
                </p>
              )}

              <div>
                <a
                  href={vl.travail_link_url || '/creer-mon-voyage'}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px',
                    color: '#c6a25c',
                    textDecoration: 'underline',
                    textUnderlineOffset: '4px',
                  }}
                >
                  {vl.travail_link_text || 'Imaginer votre voyage'}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About page: sections shown in the supplied video. */}
        <div className="about-video-reference">
          <TeamSequence data={vieLocaleData} theme={vieLocaleTheme} getStyleObj={getStyleObj} />
          <section className="about-trust" aria-labelledby="about-trust-title" style={getStyleObj(preparerTheme?.section)}>
            <p className="about-kicker" style={getStyleObj(preparerTheme?.eyebrow)}>{preparerData?.eyebrow || 'LA CONFIANCE SE CONSTRUIT'}</p>
            <h2 id="about-trust-title" style={getStyleObj(preparerTheme?.title)}>{preparerData?.title || <>Pourquoi nous confier<br />votre voyage ?</>}</h2>
            <div className="about-trust-grid" style={getStyleObj(preparerTheme?.grid)}>
              {[
                ['Une équipe sur place.', 'Nous préparons votre séjour depuis l’Inde, en tenant compte des distances, des saisons et des conditions locales.', 'compass'],
                ['Des échanges en français.', 'Vous pouvez exprimer vos attentes, poser vos questions et comprendre les choix proposés dans votre langue.', 'people'],
                ['Un parcours qui vous ressemble.', 'Nous construisons votre itinéraire autour de vos centres d’intérêt, de votre confort et du temps dont vous disposez.', 'route'],
                ['Des interlocuteurs identifiés.', 'Vous savez qui prépare votre voyage et qui contacter. Notre équipe vous accompagne avant le départ et pendant le séjour, avec une assistance disponible 24h/24 et 7j/7.', 'headset'],
              ].map(([title, description, icon], index) => (
                <article key={icon} style={getStyleObj(preparerTheme?.article)}>
                  <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" style={getStyleObj(preparerTheme?.icon)}>
                    {icon === 'compass' && <><circle cx="20" cy="20" r="15" /><path d="m26 13-4 11-9 4 4-11z" /></>}
                    {icon === 'people' && <><circle cx="16" cy="12" r="6" /><path d="M4 34v-7a12 12 0 0 1 24 0v7M27 6a6 6 0 0 1 0 12M30 23a9 9 0 0 1 6 9" /></>}
                    {icon === 'route' && <><circle cx="9" cy="8" r="4" /><circle cx="30" cy="32" r="4" /><path d="M13 8h12a8 8 0 0 1 0 16H15a4 4 0 0 0 0 8h11" /></>}
                    {icon === 'headset' && <><path d="M6 25V18a14 14 0 0 1 28 0v11a6 6 0 0 1-6 6h-5" /><rect x="3" y="18" width="7" height="13" rx="3" /><rect x="30" y="18" width="7" height="13" rx="3" /></>}
                  </svg>
                  <h3 style={getStyleObj(preparerTheme?.articleTitle)}>{preparerData?.[`box${index + 1}_title`] || title}</h3>
                  <p style={getStyleObj(preparerTheme?.articleDesc)}>{preparerData?.[`box${index + 1}_desc`] || description}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="about-values" aria-labelledby="about-values-title" style={getStyleObj(saveursTheme?.section)}>
            <p className="about-kicker">{saveursData?.eyebrow || 'CE QUI NOUS GUIDE'}</p>
            <h2 id="about-values-title" style={getStyleObj(saveursTheme?.title)}>{saveursData?.title || 'Nos valeurs.'}</h2>
            <div className="about-values-grid">
              {[
                ['Curieux.', 'Continuer à découvrir l’Inde, écouter ceux qui y vivent et partager des regards qui enrichissent votre voyage.'],
                ['Attentifs.', 'Prendre vos questions au sérieux et apporter du soin aux détails, aux échanges et à l’organisation.'],
                ['Respectueux.', 'Considérer les personnes, les cultures et les lieux que nous vous invitons à rencontrer.'],
              ].map(([title, description], index) => (
                <article key={title} style={getStyleObj(saveursTheme?.article)}><h3 style={getStyleObj(saveursTheme?.articleTitle)}>{saveursData?.[`box${index + 1}_title`] || title}</h3><span className="about-value-rule" aria-hidden="true" /><p style={getStyleObj(saveursTheme?.articleDesc)}>{saveursData?.[`box${index + 1}_desc`] || description}</p></article>
              ))}
            </div>
          </section>
        </div>

        <section className={"page-cta section about-video-cta"} style={{ backgroundImage: `linear-gradient(90deg, rgba(30,24,18,.65), rgba(30,24,18,.25)), url("${ctaData?.image || "/varanasi-opt-1600.webp"}")`, ...getStyleObj(ctaTheme?.section) }}>
          <p className={"eyebrow"} style={getStyleObj(ctaTheme?.eyebrow)}>
            {ctaData?.eyebrow || "DONNONS UNE FORME À VOS ENVIES"}
          </p>
          <h2 style={getStyleObj(ctaTheme?.title)}>
            {ctaData?.title || "Votre voyage commence par une conversation."}
          </h2>
          <p style={getStyleObj(ctaTheme?.desc)}>
            {ctaData?.desc || "Parlez-nous de vos envies, de vos dates et de votre façon de voyager. Ensemble, donnons une forme à votre prochaine découverte de l’Inde."}
          </p>
          <a
            className={"button gold"}
            href={ctaData?.buttonLink || "/creer-mon-voyage?envie=Himalaya%20%26%20Ladakh"}
            style={getStyleObj(ctaTheme?.button)}
          >
            {ctaData?.buttonText || "Parlons de votre projet"}
          </a>
        </section>
        <section className={"why-indeora section"} aria-label={"Pourquoi voyager avec Indeora"} style={getStyleObj(whyTheme?.section)}>
          <div className={"why-heading"} style={getStyleObj(whyTheme?.heading)}>
            <div>
              <p className={"eyebrow"} style={getStyleObj(whyTheme?.eyebrow)}>
                {whyData?.eyebrow || "L’ATTENTION INDEORA"}
              </p>
              <h2 style={getStyleObj(whyTheme?.title)}>
                {whyData?.title_start || "Pourquoi voyager "}
                <em style={getStyleObj(whyTheme?.titleEm)}>
                  {whyData?.title_em || "avec Indeora ?"}
                </em>
              </h2>
            </div>
            <a className={"text-link"} href={whyData?.linkUrl || "/a-propos"} style={getStyleObj(whyTheme?.link)}>
              {whyData?.linkText || "Rencontrer notre équipe →"}
            </a>
          </div>
          <div className={"why-grid"} style={getStyleObj(whyTheme?.grid)}>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className={"why-illustration why-illustration-1"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box1_title || "Experts locaux"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box1_desc || "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className={"why-illustration why-illustration-2"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box2_title || "Voyages sur mesure"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box2_desc || "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className={"why-illustration why-illustration-3"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box3_title || "Guides privés"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box3_desc || "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className={"why-illustration why-illustration-4"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box4_title || "Assistance voyage 24h/24 et 7j/7"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box4_desc || "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."}
              </p>
            </article>
          </div>
        </section>
        <style>{`
.about-video-reference{--about-dark:#303737;--about-gold:#b7ad87;font-family:'DM Sans',sans-serif}
.about-video-reference h2,.about-video-reference h3,.about-video-cta h2{font-family:'Playfair Display',Georgia,serif;font-weight:400;letter-spacing:-.035em}
.about-video-reference .about-kicker{font-size:9px;line-height:1.8;letter-spacing:.15em;text-transform:uppercase;color:var(--about-gold);margin:0 0 24px}
.about-shiv{position:relative;isolation:isolate;background:var(--about-dark);color:#fff;min-height:640px;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:6%;padding:70px 7%;overflow:hidden;box-sizing:border-box}
.about-orbits{position:absolute;inset:0;width:100%;height:100%;z-index:-1;fill:none;stroke:#b7ad87;stroke-width:2;opacity:.25;pointer-events:none}
.about-shiv-photo{display:flex;justify-content:center}.about-shiv-photo img{display:block;width:clamp(210px,17vw,330px);height:clamp(210px,17vw,330px);border-radius:50%;object-fit:cover}
.about-shiv-copy{max-width:510px}.about-shiv h2{font-size:clamp(34px,2.65vw,54px);line-height:1.1;margin:0 0 24px}.about-shiv-copy>p:not(.about-kicker){font-size:12px;line-height:1.8;margin:0 0 12px}
.about-trust{background:var(--about-dark);color:white;padding:60px 7%}.about-trust>.about-kicker,.about-trust>h2{text-align:center}.about-trust h2{font-size:clamp(32px,2.7vw,54px);line-height:1.1;margin:0 auto 54px}.about-trust-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}.about-trust-grid article{padding:0 18px;border-left:1px solid #535b56}.about-trust-grid article:first-child{padding-left:0;border-left:0}.about-trust-grid svg{width:34px;height:34px;color:var(--about-gold);margin-bottom:18px}.about-trust h3{font-size:21px;line-height:1.3;margin:0 0 12px}.about-trust-grid p{font-size:12px;line-height:1.8;margin:0}
.about-values{background:#fff;padding:60px 7%;text-align:center;color:#1d2220}.about-values h2{font-size:clamp(34px,2.7vw,54px);line-height:1.1;margin:0 0 30px}.about-values-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.about-values-grid article{border:1px solid #e3e2dc;padding:28px 28px 30px}.about-values h3{font-size:26px;line-height:1.3;margin:0;color:#918b71}.about-value-rule{display:block;width:28px;height:1px;background:#b7ad87;margin:12px auto 16px}.about-values-grid p{font-size:12px;line-height:1.9;margin:0}
#main-content .about-video-cta{box-sizing:border-box;max-width:none;width:100%;margin:0;padding:70px 7%;min-height:435px;text-align:left;background-size:cover;background-position:center 56%;color:#fff}#main-content .about-video-cta>.eyebrow{font-size:9px;letter-spacing:.16em;color:#d5c38d;margin-bottom:24px}#main-content .about-video-cta h2{font-size:clamp(36px,3.15vw,64px);line-height:1.1;max-width:650px;margin:0 0 24px;color:inherit}#main-content .about-video-cta>p:not(.eyebrow){font-size:12px;line-height:1.8;max-width:580px;margin:0 0 24px}#main-content .about-video-cta>.button{display:inline-flex;background:#c4ae73;color:#242b28;border:0;border-radius:0;padding:14px 22px;font-size:11px;text-transform:none}
@media(max-width:900px){.about-trust-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:30px}.about-trust-grid article:nth-child(3){padding-left:0;border-left:0}}
@media(max-width:600px){.about-shiv{grid-template-columns:1fr;min-height:0;padding:55px 22px;gap:36px}.about-shiv-copy{max-width:none}.about-trust,.about-values{padding:50px 22px}.about-trust-grid,.about-values-grid{grid-template-columns:1fr}.about-trust-grid article{padding:22px 0;border-left:0;border-top:1px solid #535b56}.about-trust-grid article:first-child{border-top:0}.about-trust h2{margin-bottom:30px}.about-shiv-copy>p:not(.about-kicker),.about-trust-grid p,.about-values-grid p{font-size:14px}#main-content .about-video-cta{padding:55px 22px;min-height:410px}}

/* Scoped corrections: global heading rules must not darken these sections. */
#main-content .about-trust h2,#main-content .about-trust h3{color:#fff}
.about-team-scroll{height:400vh;background:#303737;color:#fff}
.about-team-sticky{position:sticky;top:0;height:100vh;min-height:560px;overflow:hidden;isolation:isolate;background:#303737}
.about-team-orbits{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#b7ad87;stroke-width:2;opacity:.25;pointer-events:none}
.about-team-panel{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:6%;padding:100px 7%;box-sizing:border-box}
.about-team-panel:not(:first-of-type){opacity:0;visibility:hidden}
.about-team-photo{display:flex;justify-content:center;align-items:center;width:100%;max-width:480px;margin:0 auto}.about-team-photo img{max-width:100%;width:auto;height:auto;object-fit:contain;display:block}.about-team-monogram{width:clamp(210px,17vw,330px);height:clamp(210px,17vw,330px);border-radius:50%;display:grid;place-items:center;background:#e9e3d1;color:#303737;font-size:50px;font-family:Georgia,serif}
.about-team-reversed .about-team-photo{grid-column:1;grid-row:1}.about-team-reversed .about-team-copy{grid-column:2;grid-row:1}
@media(max-width:700px),(prefers-reduced-motion:reduce){.about-team-scroll{height:auto}.about-team-sticky{position:relative;height:auto;min-height:0}.about-team-panel,.about-team-panel:not(:first-of-type){position:relative;opacity:1;visibility:visible;transform:none;min-height:650px}}
@media(max-width:700px){.about-team-panel{grid-template-columns:1fr;padding:60px 22px;gap:32px}.about-team-copy{max-width:none}.about-team-copy>p:not(.about-kicker){font-size:14px}.about-team-reversed .about-team-photo,.about-team-reversed .about-team-copy{grid-column:auto;grid-row:auto}}
`}</style>
      </main>
    </>
  );
}


function TeamSequence({ data, theme, getStyleObj }) {
  const rootRef = useRef(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const panels = [...root.querySelectorAll('[data-team-panel]')];
    const media = window.matchMedia('(max-width: 700px), (prefers-reduced-motion: reduce)');
    let frame;
    const totalSteps = panels.length - 1;
    const update = () => {
      frame = null;
      if (media.matches) {
        panels.forEach(panel => {
          panel.style.removeProperty('opacity');
          panel.style.removeProperty('transform');
          panel.style.removeProperty('visibility');
        });
        return;
      }
      const rect = root.getBoundingClientRect();
      const progress = Math.max(0, Math.min(totalSteps, -rect.top / Math.max(1, rect.height - window.innerHeight) * totalSteps));
      panels.forEach((panel, index) => {
        const distance = index - progress;
        const opacity = Math.max(0, 1 - Math.abs(distance) * 1.6);
        panel.style.opacity = String(opacity);
        panel.style.transform = `translateY(${distance * 65}px)`;
        panel.style.visibility = opacity > 0 ? 'visible' : 'hidden';
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    media.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      media.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <div className="about-team-scroll" ref={rootRef} style={{ height: '600vh' }}>
      <div className="about-team-sticky" style={getStyleObj(theme?.section)}>
        <svg className="about-team-orbits" viewBox="0 0 1900 800" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="750" cy="220" rx="1250" ry="310" transform="rotate(-22 750 220)" />
          <ellipse cx="950" cy="400" rx="1150" ry="260" transform="rotate(-53 950 400)" />
        </svg>

        {/* PANEL 0: NOTRE MISSION (Screenshot 1) */}
        <section
          className="about-team-panel about-mission-panel"
          data-team-panel
          aria-labelledby="about-mission-title"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '40px 7%',
          }}
        >
          <p
            className="about-kicker"
            style={{
              margin: '0 0 24px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#b7ad87',
              ...getStyleObj(theme?.missionKicker),
            }}
          >
            {data?.mission_eyebrow || 'NOTRE MISSION'}
          </p>
          <h2
            id="about-mission-title"
            style={{
              margin: '0 0 28px',
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(36px, 3.8vw, 62px)',
              fontWeight: 400,
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              maxWidth: '820px',
              ...getStyleObj(theme?.missionTitle),
            }}
          >
            {data?.mission_title ? (
              <span style={{ whiteSpace: 'pre-line' }}>{data.mission_title}</span>
            ) : (
              <>
                Vous rapprocher de l’Inde.
                <br />
                Vous laisser la liberté
                <br />
                de la vivre.
              </>
            )}
          </h2>
          <p
            style={{
              margin: '0 auto 45px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '13px',
              lineHeight: 1.85,
              color: 'rgba(255, 255, 255, 0.88)',
              maxWidth: '620px',
              ...getStyleObj(theme?.missionDesc),
            }}
          >
            {data?.mission_desc || 'Créer des voyages privés qui associent découverte, rencontres et sérénité. Vous accompagner avec attention, tout en laissant une place à votre curiosité et à votre rythme.'}
          </p>
          <p
            style={{
              margin: 0,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '9px',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#c4ae73',
              ...getStyleObj(theme?.missionScrollNotice),
            }}
          >
            {data?.mission_scroll_text || 'FAITES DÉFILER POUR DÉCOUVRIR LA SUITE'}
          </p>
        </section>

        {/* PANEL 1: POUR NOS VOYAGEURS (Screenshot 2) */}
        <section
          className="about-team-panel"
          data-team-panel
          aria-labelledby="about-travelers-title"
        >
          <div className="about-team-copy">
            <p
              className="about-kicker"
              style={{
                margin: '0 0 20px',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '9px',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#b7ad87',
                ...getStyleObj(theme?.voyageursKicker),
              }}
            >
              {data?.voyageurs_eyebrow || 'POUR NOS VOYAGEURS'}
            </p>
            <h2
              id="about-travelers-title"
              style={{
                margin: '0 0 22px',
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(32px, 3.2vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: '-0.025em',
                color: '#ffffff',
                ...getStyleObj(theme?.voyageursTitle),
              }}
            >
              {data?.voyageurs_title ? (
                <span style={{ whiteSpace: 'pre-line' }}>{data.voyageurs_title}</span>
              ) : (
                <>
                  Partir en confiance.
                  <br />
                  Voyager à votre rythme.
                </>
              )}
            </h2>
            <p
              style={{
                margin: '0 0 24px',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '12px',
                lineHeight: 1.8,
                color: '#ffffff',
                maxWidth: '480px',
                ...getStyleObj(theme?.voyageursDesc),
              }}
            >
              {data?.voyageurs_desc || 'Vous offrir une préparation attentive, des interlocuteurs identifiés et une organisation pensée sur place. Vous aider à comprendre votre parcours avant le départ et rester présents pendant votre séjour.'}
            </p>
            <div>
              <a
                href={data?.voyageurs_link_url || '/creer-mon-voyage'}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '11px',
                  color: '#b7ad87',
                  textDecoration: 'underline',
                  textUnderlineOffset: '4px',
                  ...getStyleObj(theme?.voyageursLink),
                }}
              >
                {data?.voyageurs_link_text || 'Parlons de vos envies'}
              </a>
            </div>
          </div>
          <div className="about-team-photo" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img
              src={data?.voyageurs_image || '/artisan-reference-opt-946.webp'}
              alt={data?.voyageurs_image_alt || 'Artisan imprimeur sur textile en Inde'}
              width="946"
              height="570"
              loading="lazy"
              style={{
                display: 'block',
                width: '100%',
                maxWidth: '560px',
                height: '360px',
                objectFit: 'cover',
                borderRadius: '0',
                ...getStyleObj(theme?.voyageursImage),
              }}
            />
          </div>
        </section>

        {/* PANEL 2: POUR LES PERSONNES QUI VOUS ACCUEILLENT (Screenshot 3) */}
        <section
          className="about-team-panel about-team-reversed"
          data-team-panel
          aria-labelledby="about-hosts-title"
        >
          <div className="about-team-photo" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img
              src={data?.accueillent_image || '/yoga-original.png'}
              alt={data?.accueillent_image_alt || 'Des rencontres respectueuses en Inde'}
              width="946"
              height="570"
              loading="lazy"
              style={{
                display: 'block',
                width: '100%',
                maxWidth: '560px',
                height: '360px',
                objectFit: 'cover',
                borderRadius: '0',
                ...getStyleObj(theme?.accueillentImage),
              }}
            />
          </div>
          <div className="about-team-copy">
            <p
              className="about-kicker"
              style={{
                margin: '0 0 20px',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '9px',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#b7ad87',
                ...getStyleObj(theme?.accueillentKicker),
              }}
            >
              {data?.accueillent_eyebrow || 'POUR LES PERSONNES QUI VOUS ACCUEILLENT'}
            </p>
            <h2
              id="about-hosts-title"
              style={{
                margin: '0 0 22px',
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(32px, 3.2vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: '-0.025em',
                color: '#ffffff',
                ...getStyleObj(theme?.accueillentTitle),
              }}
            >
              {data?.accueillent_title ? (
                <span style={{ whiteSpace: 'pre-line' }}>{data.accueillent_title}</span>
              ) : (
                <>
                  Des rencontres
                  <br />
                  qui respectent
                  <br />
                  ceux qui les rendent
                  <br />
                  possibles.
                </>
              )}
            </h2>
            <p
              style={{
                margin: '0 0 24px',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '12px',
                lineHeight: '1.8',
                color: '#ffffff',
                maxWidth: '480px',
                ...getStyleObj(theme?.accueillentDesc),
              }}
            >
              {data?.accueillent_desc || 'Travailler avec les partenaires locaux, considérer leurs savoir-faire et préparer des expériences respectueuses des personnes, des traditions et des lieux.'}
            </p>
            <div>
              <a
                href={data?.accueillent_link_url || '/esprit-indeora'}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '11px',
                  color: '#b7ad87',
                  textDecoration: 'underline',
                  textUnderlineOffset: '4px',
                  ...getStyleObj(theme?.accueillentLink),
                }}
              >
                {data?.accueillent_link_text || 'Découvrir notre esprit'}
              </a>
            </div>
          </div>
        </section>

        {/* PANEL 3: VISHNU */}
        <section
          className="about-team-panel"
          data-team-panel
          aria-labelledby="team-vishnu"
        >
          <div className="about-team-copy" style={getStyleObj(theme?.content)}>
            <p className="about-kicker">{data?.vishnu_role || 'FONDATEUR · GUIDE FRANCOPHONE'}</p>
            <h2 id="team-vishnu" style={{ color: '#fff', margin: '0 0 24px', ...getStyleObj(theme?.title) }}>
              {data?.vishnu_title ? (
                <span style={{ whiteSpace: 'pre-line' }}>{data.vishnu_title}</span>
              ) : (
                <>
                  Bonjour,
                  <br />
                  je suis Vishnu.
                </>
              )}
            </h2>
            <p style={{ margin: '0 0 12px', ...getStyleObj(theme?.desc1) }}>
              {data?.vishnu_desc1 || 'J’ai grandi au Rajasthan et je travaille dans le tourisme depuis 2012. Ma formation en beaux-arts nourrit mon regard sur les paysages, l’architecture et les gestes des artisans.'}
            </p>
            <p style={{ margin: '0 0 12px', ...getStyleObj(theme?.desc2) }}>
              {data?.vishnu_desc2 || 'J’ai également vécu en France et voyagé dans plusieurs pays. Ces expériences m’ont appris à relier deux cultures : comprendre les attentes des voyageurs francophones et leur donner les clés pour découvrir l’Inde.'}
            </p>
            <p style={{ margin: '0 0 20px', ...getStyleObj(theme?.desc3) }}>
              {data?.vishnu_desc3 || 'Chez Indeora, je participe personnellement à la conception des itinéraires. J’aime partager les lieux que vous rêvez de voir, mais aussi ceux qui prennent tout leur sens grâce à une rencontre.'}
            </p>
            <div>
              <a className="text-link" href={data?.vishnu_link_url || '/creer-mon-voyage'} style={{ color: '#b7ad87', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
                {data?.vishnu_link_text || 'Échanger avec notre équipe'}
              </a>
            </div>
          </div>
          <div className="about-team-photo">
            {data?.vishnu_image ? (
              <img
                src={data.vishnu_image}
                alt={data?.vishnu_image_alt || 'Vishnu'}
                width="400"
                height="400"
                loading="lazy"
                style={{
                  width: 'auto',
                  maxWidth: '100%',
                  maxHeight: 'clamp(200px, 30vw, 360px)',
                  height: 'auto',
                  borderRadius: data?.vishnu_radius !== undefined && data.vishnu_radius !== '' ? data.vishnu_radius : (data?.vishnu_fit === 'cover' ? '50%' : '0px'),
                  objectFit: data?.vishnu_fit || 'contain',
                  backgroundColor: data?.vishnu_bg || 'transparent',
                  padding: '0px',
                  boxShadow: data?.vishnu_shadow ? '0 10px 30px rgba(0,0,0,0.3)' : 'none',
                  display: 'block',
                }}
              />
            ) : (
              <span className="about-team-monogram">{data?.vishnu_monogram || 'VS'}</span>
            )}
          </div>
        </section>

        {/* PANEL 4: XAVIER (Monogram) */}
        <section
          className="about-team-panel"
          data-team-panel
          aria-labelledby="team-xavier"
        >
          <div className="about-team-copy" style={getStyleObj(theme?.content)}>
            <p className="about-kicker">{data?.xavier_role || 'FRANCE · RELATION VOYAGEURS'}</p>
            <h2 id="team-xavier" style={{ color: '#fff', margin: '0 0 24px', ...getStyleObj(theme?.title) }}>
              {data?.xavier_title ? (
                <span style={{ whiteSpace: 'pre-line' }}>{data.xavier_title}</span>
              ) : (
                <>
                  Bonjour,
                  <br />
                  je suis Xavier.
                </>
              )}
            </h2>
            <p style={{ margin: '0 0 12px', ...getStyleObj(theme?.desc1) }}>
              {data?.xavier_desc1 || 'Depuis la France, Xavier facilite les échanges avec les voyageurs francophones. Il vous accompagne dans vos questions et dans la préparation de votre séjour.'}
            </p>
            <p style={{ margin: '0 0 20px', ...getStyleObj(theme?.desc2) }}>
              {data?.xavier_desc2 || 'Son expérience complète celle de l’équipe en Inde : un dialogue en français, votre interlocuteur et la préparation de votre voyage.'}
            </p>
          </div>
          <div className="about-team-photo">
            {data?.xavier_image ? (
              <img
                src={data.xavier_image}
                alt={data?.xavier_image_alt || 'Xavier'}
                width="400"
                height="400"
                loading="lazy"
                style={{
                  width: 'auto',
                  maxWidth: '100%',
                  maxHeight: 'clamp(200px, 30vw, 360px)',
                  height: 'auto',
                  borderRadius: data?.xavier_radius !== undefined && data.xavier_radius !== '' ? data.xavier_radius : (data?.xavier_fit === 'cover' ? '50%' : '0px'),
                  objectFit: data?.xavier_fit || 'contain',
                  backgroundColor: data?.xavier_bg || 'transparent',
                  padding: '0px',
                  boxShadow: data?.xavier_shadow ? '0 10px 30px rgba(0,0,0,0.3)' : 'none',
                  display: 'block',
                }}
              />
            ) : (
              <span className="about-team-monogram">{data?.xavier_monogram || 'X'}</span>
            )}
          </div>
        </section>

        {/* PANEL 5: SHIV LAL (Fort Photo) */}
        <section
          className="about-team-panel about-team-reversed"
          data-team-panel
          aria-labelledby="team-shiv"
        >
          <div className="about-team-photo">
            <img
              src={data?.shiv_image || '/state-editorial-rajasthan-960.webp'}
              alt={data?.shiv_image_alt || 'Shiv Lal - Inde suivi des dossiers'}
              width="400"
              height="400"
              loading="lazy"
              style={{
                borderRadius: '50%',
                objectFit: 'cover',
                ...getStyleObj(theme?.image1),
              }}
            />
          </div>
          <div className="about-team-copy" style={getStyleObj(theme?.content)}>
            <p className="about-kicker">{data?.shiv_role || 'INDE · SUIVI DES DOSSIERS'}</p>
            <h2 id="team-shiv" style={{ color: '#fff', margin: '0 0 24px', ...getStyleObj(theme?.title) }}>
              {data?.shiv_title ? (
                <span style={{ whiteSpace: 'pre-line' }}>{data.shiv_title}</span>
              ) : (
                <>
                  Bonjour,
                  <br />
                  je suis Shiv Lal.
                </>
              )}
            </h2>
            <p style={{ margin: '0 0 12px', ...getStyleObj(theme?.desc1) }}>
              {data?.shiv_desc1 || 'Shiv Lal participe au suivi comptable et aux réservations. Il accompagne la gestion des dossiers et la coordination des prestations retenues.'}
            </p>
            <p style={{ margin: '0 0 20px', ...getStyleObj(theme?.desc2) }}>
              {data?.shiv_desc2 || 'Son travail en coulisses contribue à une préparation suivie et cohérente.'}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
