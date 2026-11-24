export default function Page({
  pageSettings = {},
  heroData = null,
  heroTheme: heroThemeProp = null,
  postageData = null,
  postageTheme: postageThemeProp = null,
  cardsData = null,
  cardsTheme: cardsThemeProp = null,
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

  const hero = heroData || pageSettings['page_experiences_hero'] || {
    breadcrumbHome: "Accueil",
    breadcrumbText: "Expériences en Inde — rencontres, saveurs et nature",
    image: "/artisan-reference-opt-946.webp",
    imageAlt: "Les moments qui restent.",
    eyebrow: "EXPÉRIENCES EN INDE",
    title: "Les moments\nqui restent.",
    desc: "Un voyage se raconte souvent à travers ses détails. Voici quelques façons de rencontrer l’Inde, à construire avec vous."
  };

  const heroTheme = heroThemeProp || pageSettings['page_experiences_theme_hero'] || null;

  const postage = postageData || pageSettings['page_experiences_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = postageThemeProp || pageSettings['page_experiences_theme_postage'] || null;

  const cards = cardsData || pageSettings['page_experiences_cards'] || [
    {
      id: "artisans",
      linkUrl: "/rencontres-artisans",
      image: "/artisan-reference-opt-946.webp",
      imageAlt: "L’Inde, de main en main.",
      eyebrow: "Rencontres avec les artisans en Inde",
      title: "L’Inde, de main en main.",
      desc: "Un tissu imprimé au tampon, une pièce façonnée, un savoir-faire transmis : découvrir l’Inde en regardant ceux qui la créent.",
      linkText: "Découvrir ce voyage"
    },
    {
      id: "saveurs",
      linkUrl: "/saveurs-inde",
      image: "/artisan-reference-opt-946.webp",
      imageAlt: "Se laisser guider par les saveurs.",
      eyebrow: "Cuisine et découvertes en Inde",
      title: "Se laisser guider par les saveurs.",
      desc: "Un marché, une recette et le temps de parler de ce qui se partage à table. La cuisine devient une porte d’entrée dans une région.",
      linkText: "Découvrir ce voyage"
    },
    {
      id: "hebergements",
      linkUrl: "/hebergements-charme",
      image: "/jaipur-opt-960.webp",
      imageAlt: "Dormir dans une histoire.",
      eyebrow: "Hôtels de charme en Inde",
      title: "Dormir dans une histoire.",
      desc: "Une adresse ne se résume pas à une catégorie. Son atmosphère, son emplacement et la qualité de l’accueil comptent autant que sa décoration.",
      linkText: "Découvrir ce voyage"
    },
    {
      id: "chauffeur",
      linkUrl: "/voyage-chauffeur",
      image: "/guide-reference-opt-942.webp",
      imageAlt: "Prendre la route autrement.",
      eyebrow: "Voyage en Inde avec chauffeur privé",
      title: "Prendre la route autrement.",
      desc: "La liberté de s’arrêter, de prendre son temps et de relier les étapes avec un professionnel qui connaît le terrain.",
      linkText: "Découvrir ce voyage"
    },
    {
      id: "safaris",
      linkUrl: "/safaris-inde",
      image: "/kerala-opt-960.webp",
      imageAlt: "Une Inde plus sauvage.",
      eyebrow: "Safaris et voyages nature en Inde",
      title: "Une Inde plus sauvage.",
      desc: "Observer un paysage vivant : les animaux, les oiseaux, la lumière et les traces laissées dans la forêt.",
      linkText: "Découvrir ce voyage"
    }
  ];

  const cardsTheme = cardsThemeProp || pageSettings['page_experiences_theme_cards'] || null;

  const cta = ctaData || pageSettings['page_experiences_cta'] || {
    eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
    title: "Et si nous en parlions ?",
    desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
    buttonText: "Créons votre voyage",
    buttonUrl: "/creer-mon-voyage?envie=Votre%20voyage%20en%20Inde"
  };

  const ctaTheme = ctaThemeProp || pageSettings['page_experiences_theme_cta'] || null;

  const why = whyData || pageSettings['page_experiences_why'] || {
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

  const whyTheme = whyThemeProp || pageSettings['page_experiences_theme_why'] || null;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>

      <main id="main-content">
        {/* Hero Section */}
        <section className="page-hero" style={getStyleObj(heroTheme?.section)}>
          <nav className="hero-breadcrumbs" aria-label="Fil d’Ariane" style={getStyleObj(heroTheme?.breadcrumbs)}>
            <a href="/">{hero.breadcrumbHome || "Accueil"}</a>
            <span>/</span>
            <span>{hero.breadcrumbText || "Expériences en Inde — rencontres, saveurs et nature"}</span>
          </nav>

          {hero.image && (
            <img
              src={hero.image}
              alt={hero.imageAlt || "Expériences en Inde"}
              width="946"
              height="570"
              decoding="async"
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
                  Les moments
                  <br />
                  <em>qui restent.</em>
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

        {/* Page Cards (Experiences List) */}
        <section className="section" style={getStyleObj(cardsTheme?.section)}>
          <div className="page-cards" style={getStyleObj(cardsTheme?.grid)}>
            {cards.map((card, idx) => (
              <a key={card.id || idx} className="page-card" href={card.linkUrl || "#"} style={getStyleObj(cardsTheme?.card)}>
                {card.image && (
                  <img
                    src={card.image}
                    alt={card.imageAlt || card.title || "Illustration"}
                    loading="lazy"
                    width="946"
                    height="570"
                    decoding="async"
                    style={getStyleObj(cardsTheme?.image)}
                  />
                )}

                <div style={getStyleObj(cardsTheme?.cardBody)}>
                  {card.eyebrow && <p className="eyebrow" style={getStyleObj(cardsTheme?.eyebrow)}>{card.eyebrow}</p>}
                  {card.title && <h3 style={getStyleObj(cardsTheme?.title)}>{card.title}</h3>}
                  {card.desc && <p style={getStyleObj(cardsTheme?.desc)}>{card.desc}</p>}
                  {card.linkText && <span className="text-link" style={getStyleObj(cardsTheme?.link)}>{card.linkText}</span>}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Page CTA */}
        <section className="page-cta section" style={getStyleObj(ctaTheme?.section)}>
          {cta.eyebrow && <p className="eyebrow" style={getStyleObj(ctaTheme?.eyebrow)}>{cta.eyebrow}</p>}
          {cta.title && <h2 style={getStyleObj(ctaTheme?.title)}>{cta.title}</h2>}
          {cta.desc && <p style={getStyleObj(ctaTheme?.desc)}>{cta.desc}</p>}
          {cta.buttonText && cta.buttonUrl && (
            <a className="button gold" href={cta.buttonUrl} style={getStyleObj(ctaTheme?.button)}>
              {cta.buttonText}
            </a>
          )}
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
