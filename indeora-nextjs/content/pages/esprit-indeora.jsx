export default function Page({
  pageSettings = {},
  heroData = null,
  heroTheme: heroThemeProp = null,
  postageData = null,
  postageTheme: postageThemeProp = null,
  navLinks: navLinksProp = null,
  navTheme: navThemeProp = null,
  storiesData = null,
  storiesTheme: storiesThemeProp = null,
  ctaData = null,
  ctaTheme: ctaThemeProp = null,
  whyData = null,
  whyTheme: whyThemeProp = null
}) {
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

  const hero = heroData || pageSettings['page_esprit_indeora_hero'] || {
    image: "/indeora-values-original-opt-1200.webp",
    imageAlt: "Photographie du site Indeora : les temples sculptés d’Ellora",
    eyebrow: "L’ESPRIT INDEORA",
    title: "Voyager moins vite.\nRessentir davantage.",
    desc: "Une Inde humaine, vivante et sensible. Notre façon de voyager commence par l’attention que l’on porte aux lieux et à ceux qui les habitent."
  };

  const heroTheme = heroThemeProp || pageSettings['page_esprit_indeora_theme_hero'] || null;

  const postage = postageData || pageSettings['page_esprit_indeora_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = postageThemeProp || pageSettings['page_esprit_indeora_theme_postage'] || null;

  const navLinks = navLinksProp || pageSettings['page_esprit_indeora_nav'] || [
    { label: "Le temps retrouve sa place.", url: "#lecture-1" },
    { label: "Là où les histoires commencent.", url: "#lecture-2" },
    { label: "L’exception dans les détails.", url: "#lecture-3" },
    { label: "Se laisser surprendre. Se sentir accompagné.", url: "#lecture-4" }
  ];

  const navTheme = navThemeProp || pageSettings['page_esprit_indeora_theme_nav'] || null;

  const stories = storiesData || pageSettings['page_esprit_indeora_stories'] || [
    {
      id: "lecture-1",
      image: "/south-reference-opt-942.webp",
      imageAlt: "Le temps retrouve sa place.",
      eyebrow: "NOTRE PHILOSOPHIE",
      titleStart: "Le temps retrouve ",
      titleEm: "sa place.",
      desc1: "Nous croyons qu’un beau voyage ne se résume pas à une liste de lieux visités. Une conversation, un atelier ou un paysage peuvent laisser une empreinte plus profonde qu’une journée trop remplie.",
      desc2: "Nous accordons les trajets, les découvertes et les pauses à votre rythme. Le programme donne un fil conducteur, sans retirer au voyage sa part de curiosité.",
      linkText: "",
      linkUrl: "",
      reverse: false
    },
    {
      id: "lecture-2",
      image: "/artisan-reference-opt-946.webp",
      imageAlt: "Là où les histoires commencent.",
      eyebrow: "LES RENCONTRES",
      titleStart: "Là où les histoires ",
      titleEm: "commencent.",
      desc1: "Les traditions se transmettent dans les ateliers, les maisons et les lieux de pratique. Nous cherchons des découvertes qui permettent de comprendre ce que l’on regarde.",
      desc2: "Une rencontre n’est pas une scène que l’on impose. Elle se prépare avec les interlocuteurs locaux, en respectant leurs disponibilités et leurs habitudes.",
      linkText: "Découvrir les savoir-faire",
      linkUrl: "/rencontres-artisans",
      reverse: true
    },
    {
      id: "lecture-3",
      image: "/jaipur-opt-960.webp",
      imageAlt: "L’exception dans les détails.",
      eyebrow: "LE CONFORT ET LE CARACTÈRE",
      titleStart: "L’exception ",
      titleEm: "dans les détails.",
      desc1: "Un hébergement bien placé, un accueil attentif et une journée qui respire : les détails rendent l’expérience plus fluide. Le confort se choisit selon votre manière de voyager.",
      desc2: "Nous présentons les adresses et les prestations retenues avant réservation. Une maison patrimoniale, un hôtel contemporain ou une halte au bord de l’eau racontent chacun une autre Inde.",
      linkText: "Choisir les adresses",
      linkUrl: "/hebergements-charme",
      reverse: false
    },
    {
      id: "lecture-4",
      image: "/guide-reference-opt-942.webp",
      imageAlt: "Se laisser surprendre. Se sentir accompagné.",
      eyebrow: "VOTRE LIBERTÉ",
      titleStart: "Se laisser surprendre. ",
      titleEm: "Se sentir accompagné.",
      desc1: "Un chauffeur privé, des guides pour les étapes choisies et une équipe francophone sur place : nous préparons l’organisation pour vous permettre de vivre le voyage sereinement.",
      desc2: "La préparation reste une conversation. Nous discutons de vos attentes, des contraintes et des choix qui comptent pour vous avant de confirmer votre parcours.",
      linkText: "Notre façon de créer votre voyage",
      linkUrl: "/voyage-sur-mesure",
      reverse: true
    }
  ];

  const storiesTheme = storiesThemeProp || pageSettings['page_esprit_indeora_theme_stories'] || null;

  const cta = ctaData || pageSettings['page_esprit_indeora_cta'] || {
    eyebrow: "VOTRE HISTOIRE RESTE À ÉCRIRE",
    titleStart: "Une envie d’Inde ? ",
    titleEm: "Parlons-en.",
    desc: "Partagez vos dates, vos envies et votre façon de voyager. Nous imaginons votre parcours ensemble, en français.",
    buttonText: "Créons votre voyage",
    buttonUrl: "/creer-mon-voyage"
  };

  const ctaTheme = ctaThemeProp || pageSettings['page_esprit_indeora_theme_cta'] || null;

  const why = whyData || pageSettings['page_esprit_indeora_why'] || {
    eyebrow: "L’ATTENTION INDEORA",
    titleStart: "Pourquoi voyager ",
    titleEm: "avec Indeora ?",
    linkText: "Rencontrer notre équipe →",
    linkUrl: "/a-propos",
    cards: [
      {
        title: "Experts locaux",
        desc: "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."
      },
      {
        title: "Voyages sur mesure",
        desc: "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."
      },
      {
        title: "Guides privés",
        desc: "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."
      },
      {
        title: "Assistance voyage 24h/24 et 7j/7",
        desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
      }
    ]
  };

  const whyTheme = whyThemeProp || pageSettings['page_esprit_indeora_theme_why'] || null;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>

      <main id="main-content">
        {/* Hero Section */}
        <section className="signature-hero" style={getStyleObj(heroTheme?.section)}>
          {hero.image && (
            <img
              src={hero.image}
              alt={hero.imageAlt || "Photographie du site Indeora"}
              decoding="async"
              width="1200"
              height="900"
              fetchPriority="high"
              style={getStyleObj(heroTheme?.image)}
            />
          )}

          <div style={getStyleObj(heroTheme?.content)}>
            {hero.eyebrow && <p className="eyebrow" style={getStyleObj(heroTheme?.eyebrow)}>{hero.eyebrow}</p>}

            <h1 style={getStyleObj(heroTheme?.title)}>
              {hero.title ? (
                hero.title.includes('\n') ? (
                  hero.title.split('\n').map((line, idx) => (
                    <span key={idx}>
                      {idx > 0 && <br />}
                      {idx === 1 ? <em>{line}</em> : line}
                    </span>
                  ))
                ) : (
                  hero.title
                )
              ) : (
                <>
                  Voyager moins vite.
                  <br />
                  <em>Ressentir davantage.</em>
                </>
              )}
            </h1>

            {hero.desc && <p style={getStyleObj(heroTheme?.desc)}>{hero.desc}</p>}
          </div>
        </section>

        {/* Postage Strip */}
        <section className="postage-strip" aria-label="Notre signature" style={getStyleObj(postageTheme?.section)}>
          <div className="postage-copy" style={getStyleObj(postageTheme?.copy)}>
            {postage.eyebrow && <p className="eyebrow" style={getStyleObj(postageTheme?.eyebrow)}>{postage.eyebrow}</p>}
            {postage.title && <h2 style={getStyleObj(postageTheme?.title)}>{postage.title}</h2>}
            {postage.desc && <p style={getStyleObj(postageTheme?.desc)}>{postage.desc}</p>}
          </div>

          <div
            className="postage-seal original-indeora-stamp"
            aria-hidden="true"
            style={getStyleObj(postageTheme?.seal)}
          />
        </section>

        {/* Reading Index / Nav */}
        <nav className="reading-index" aria-label="Sommaire de cette page" style={getStyleObj(navTheme?.nav)}>
          <span style={getStyleObj(navTheme?.label)}>Dans cette page</span>
          {navLinks.map((link, idx) => (
            <a key={idx} href={link.url} style={getStyleObj(navTheme?.link)}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Story Rows */}
        {stories.map((story, idx) => (
          <section
            key={story.id || idx}
            className={`story-row ${story.reverse ? 'reverse' : ''}`}
            id={story.id}
            style={getStyleObj(storiesTheme?.section)}
          >
            <div className="story-photo" style={getStyleObj(storiesTheme?.photo)}>
              {story.image && (
                <img
                  src={story.image}
                  alt={story.imageAlt || story.titleStart || "Illustration"}
                  loading="lazy"
                  width="942"
                  height="576"
                  decoding="async"
                  style={getStyleObj(storiesTheme?.image)}
                />
              )}
            </div>

            <div className="story-copy" style={getStyleObj(storiesTheme?.copy)}>
              {story.eyebrow && <p className="eyebrow" style={getStyleObj(storiesTheme?.eyebrow)}>{story.eyebrow}</p>}

              <h2 style={getStyleObj(storiesTheme?.title)}>
                {story.titleStart}
                {story.titleEm && <em>{story.titleEm}</em>}
              </h2>

              {story.desc1 && <p style={getStyleObj(storiesTheme?.desc1)}>{story.desc1}</p>}
              {story.desc2 && <p style={getStyleObj(storiesTheme?.desc2)}>{story.desc2}</p>}

              {story.linkText && story.linkUrl && (
                <a className="text-link" href={story.linkUrl} style={getStyleObj(storiesTheme?.link)}>
                  {story.linkText}
                </a>
              )}
            </div>
          </section>
        ))}

        {/* Signature CTA */}
        <section className="signature-cta" style={getStyleObj(ctaTheme?.section)}>
          <div style={getStyleObj(ctaTheme?.leftCol)}>
            {cta.eyebrow && <p className="eyebrow" style={getStyleObj(ctaTheme?.eyebrow)}>{cta.eyebrow}</p>}

            <h2 style={getStyleObj(ctaTheme?.title)}>
              {cta.titleStart}
              {cta.titleEm && <em>{cta.titleEm}</em>}
            </h2>
          </div>

          <div style={getStyleObj(ctaTheme?.rightCol)}>
            {cta.desc && <p style={getStyleObj(ctaTheme?.desc)}>{cta.desc}</p>}

            {cta.buttonText && cta.buttonUrl && (
              <a className="button gold" href={cta.buttonUrl} style={getStyleObj(ctaTheme?.button)}>
                {cta.buttonText}
              </a>
            )}
          </div>
        </section>

        {/* Why Indeora Section */}
        <section
          className="why-indeora section"
          aria-label="Pourquoi voyager avec Indeora"
          style={getStyleObj(whyTheme?.section)}
        >
          <div className="why-heading" style={getStyleObj(whyTheme?.heading)}>
            <div>
              {why.eyebrow && <p className="eyebrow" style={getStyleObj(whyTheme?.eyebrow)}>{why.eyebrow}</p>}

              <h2 style={getStyleObj(whyTheme?.title)}>
                {why.titleStart}
                {why.titleEm && <em>{why.titleEm}</em>}
              </h2>
            </div>

            {why.linkText && why.linkUrl && (
              <a className="text-link" href={why.linkUrl} style={getStyleObj(whyTheme?.link)}>
                {why.linkText}
              </a>
            )}
          </div>

          <div className="why-grid" style={getStyleObj(whyTheme?.grid)}>
            {why.cards?.map((card, idx) => (
              <article key={idx} style={getStyleObj(whyTheme?.card)}>
                {card.image ? (
                  <img
                    src={card.image}
                    alt={card.title || "Illustration"}
                    className="why-illustration"
                    style={{ objectFit: 'cover', borderRadius: '50%', ...getStyleObj(whyTheme?.cardImage) }}
                  />
                ) : (
                  <span
                    className={`why-illustration why-illustration-${idx + 1}`}
                    aria-hidden="true"
                  />
                )}

                <h3 style={getStyleObj(whyTheme?.cardTitle)}>{card.title}</h3>

                <p style={getStyleObj(whyTheme?.cardDesc)}>{card.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
