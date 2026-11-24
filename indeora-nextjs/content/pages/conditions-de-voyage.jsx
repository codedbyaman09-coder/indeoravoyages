import React from 'react';

export default function Content({
  openingData,
  openingTheme,
  navData,
  navTheme,
  chaptersData,
  chaptersTheme,
  ctaData,
  ctaTheme,
  whyData,
  whyTheme
}) {
  // 1. OPENING / HERO DEFAULT DATA
  const defaultOpening = {
    eyebrow: 'LA PRÉPARATION DE VOTRE VOYAGE',
    title: 'Un projet clair.\nDes détails partagés.',
    titleItalic: 'Des détails partagés.',
    desc: 'Cette page présente le déroulement de la réservation. Les conditions contractuelles propres à votre voyage vous seront communiquées avec votre proposition.',
    image: '',
    imageAlt: 'Conditions de voyage Indeora'
  };
  const opening = { ...defaultOpening, ...openingData };

  // 2. NAV (Sommaire) DEFAULT DATA
  const defaultNav = [
    { label: '01 · Votre proposition.', text: '01 · Votre proposition.', url: '#lecture-1', href: '#lecture-1' },
    { label: '02 · Avant confirmation.', text: '02 · Avant confirmation.', url: '#lecture-2', href: '#lecture-2' },
    { label: '03 · Les documents du voyage.', text: '03 · Les documents du voyage.', url: '#lecture-3', href: '#lecture-3' },
    { label: 'Une question sur votre dossier ?', text: 'Une question sur votre dossier ?', url: '#lecture-4', href: '#lecture-4' }
  ];
  let navLinks = defaultNav;
  if (Array.isArray(navData) && navData.length > 0) {
    navLinks = navData;
  } else if (navData?.links && Array.isArray(navData.links)) {
    navLinks = navData.links;
  }

  // 3. CHAPTERS DEFAULT DATA
  const defaultChapters = [
    {
      id: 'lecture-1',
      title: '01 · Votre proposition.',
      p1: 'Nous préparons un programme et un devis sur la base de vos dates, du nombre de voyageurs et des prestations souhaitées. La proposition précise les inclusions, les exclusions et les disponibilités à confirmer.',
      p2: 'Un itinéraire affiché sur le site ne constitue pas une réservation ni une garantie de disponibilité.',
      image: '',
      imageAlt: ''
    },
    {
      id: 'lecture-2',
      title: '02 · Avant confirmation.',
      p1: 'Vérifiez les noms des voyageurs, les dates, les horaires, les chambres, les repas et les prestations. Partagez vos questions et vos besoins avant de valider.',
      p2: 'Les modalités de paiement, de modification et d’annulation applicables doivent être précisées dans les documents de votre réservation. Demandez ces informations avant tout engagement.',
      image: '',
      imageAlt: ''
    },
    {
      id: 'lecture-3',
      title: '03 · Les documents du voyage.',
      p1: 'Le programme confirmé, les informations pratiques et les coordonnées utiles vous sont transmis selon l’organisation du séjour. Les passeports, visas et assurances restent à vérifier pour chaque voyageur.',
      p2: 'En cas de changement de vol ou de besoin particulier, prévenez l’équipe afin d’étudier les adaptations possibles.',
      image: '',
      imageAlt: ''
    }
  ];
  const chapters = Array.isArray(chaptersData) && chaptersData.length > 0 ? chaptersData : defaultChapters;

  // 4. CTA DEFAULT DATA
  const defaultCta = {
    id: 'lecture-4',
    title: 'Une question sur votre dossier ?',
    desc: 'Pour obtenir les conditions de vente et les modalités applicables à votre projet, écrivez à l’équipe en précisant votre voyage.',
    btnText: 'DEMANDER LES DOCUMENTS',
    btnUrl: 'mailto:bonjour@indeoravoyages.com?subject=Conditions%20de%20vente%20de%20mon%20voyage',
    image: '',
    imageAlt: ''
  };
  const cta = { ...defaultCta, ...ctaData };

  // 5. WHY INDEORA DEFAULT DATA
  const defaultWhy = {
    eyebrow: 'L’ATTENTION INDEORA',
    title_start: 'Pourquoi voyager ',
    title_em: 'avec Indeora ?',
    linkText: 'Rencontrer notre équipe →',
    linkUrl: '/a-propos',
    box1_title: 'Experts locaux',
    box1_desc: 'Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.',
    box1_image: '',
    box2_title: 'Voyages sur mesure',
    box2_desc: 'Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.',
    box2_image: '',
    box3_title: 'Guides privés',
    box3_desc: 'Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.',
    box3_image: '',
    box4_title: 'Assistance voyage 24h/24 et 7j/7',
    box4_desc: 'Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.',
    box4_image: ''
  };
  const why = { ...defaultWhy, ...whyData };

  // Dynamic Theme Helpers
  const openingSecStyle = openingTheme?.section || {};
  const openingImageStyle = openingTheme?.image || {};
  const openingEyebrowStyle = openingTheme?.eyebrow || {};
  const openingTitleStyle = openingTheme?.title || {};
  const openingDescStyle = openingTheme?.desc || {};

  const navSecStyle = navTheme?.nav || {};
  const navLinkStyle = navTheme?.link || {};

  const chapSecStyle = chaptersTheme?.section || {};
  const chapTitleStyle = chaptersTheme?.title || {};
  const chapTextStyle = chaptersTheme?.text || {};

  const ctaSecStyle = ctaTheme?.section || {};
  const ctaTitleStyle = ctaTheme?.title || {};
  const ctaDescStyle = ctaTheme?.desc || {};
  const ctaBtnStyle = ctaTheme?.button || {};

  const whySecStyle = whyTheme?.section || {};
  const whyEyebrowStyle = whyTheme?.eyebrow || {};
  const whyTitleStyle = whyTheme?.title || {};
  const whyLinkStyle = whyTheme?.link || {};
  const whyArticleStyle = whyTheme?.article || {};
  const whyBoxTitleStyle = whyTheme?.boxTitle || {};
  const whyBoxDescStyle = whyTheme?.boxDesc || {};

  const whyCards = [
    { title: why.box1_title, desc: why.box1_desc, image: why.box1_image, iconClass: 'why-illustration-1' },
    { title: why.box2_title, desc: why.box2_desc, image: why.box2_image, iconClass: 'why-illustration-2' },
    { title: why.box3_title, desc: why.box3_desc, image: why.box3_image, iconClass: 'why-illustration-3' },
    { title: why.box4_title, desc: why.box4_desc, image: why.box4_image, iconClass: 'why-illustration-4' }
  ];

  const hasHeroImage = Boolean(opening.image);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>

      <main id="main-content">
        {/* 1. HERO SECTION (FULL WIDTH IMAGE SUPPORT) */}
        {hasHeroImage ? (
          <section
            className="signature-hero page-hero"
            style={{
              height: '560px',
              marginTop: '-102px',
              position: 'relative',
              color: '#fff8e9',
              overflow: 'hidden',
              ...openingSecStyle
            }}
          >
            <img
              src={opening.image}
              alt={opening.imageAlt || 'Conditions de voyage Indeora'}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                ...openingImageStyle
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: '7%',
                right: '7%',
                top: '24%',
                maxWidth: '840px',
                zIndex: 1
              }}
            >
              <nav
                className="hero-breadcrumbs"
                aria-label="Fil d’Ariane"
                style={{
                  position: 'relative',
                  top: 'auto',
                  left: 'auto',
                  right: 'auto',
                  marginBottom: '26px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <a href="/">Accueil</a>
                <span>/</span>
                <span>Conditions de voyage</span>
              </nav>

              <p className="eyebrow" style={{ color: '#f6d398', fontSize: '12px', letterSpacing: '2px', marginBottom: '18px', ...openingEyebrowStyle }}>
                {opening.eyebrow}
              </p>

              <h1 style={{ color: '#fff8e9', fontSize: 'clamp(42px, 5vw, 68px)', lineHeight: 1.1, margin: '0 0 20px', ...openingTitleStyle }}>
                {opening.title ? (
                  opening.title.split('\n').map((line, idx) => (
                    <span key={idx}>
                      {idx > 0 && <br />}
                      {idx === 1 ? <em>{line}</em> : line}
                    </span>
                  ))
                ) : (
                  <>
                    Un projet clair.<br />
                    <em>Des détails partagés.</em>
                  </>
                )}
              </h1>

              <p style={{ color: '#fff8e9', fontSize: '18px', lineHeight: 1.8, maxWidth: '670px', margin: 0, ...openingDescStyle }}>
                {opening.desc}
              </p>
            </div>
          </section>
        ) : (
          <section className="page-opening section" style={openingSecStyle}>
            <div className="breadcrumbs">
              <a href="/">Accueil</a>
              <span>/</span>
              <span>Conditions de voyage</span>
            </div>

            <p className="eyebrow" style={openingEyebrowStyle}>
              {opening.eyebrow}
            </p>

            <h1 style={openingTitleStyle}>
              {opening.title}
              {opening.titleItalic && !opening.title.includes(opening.titleItalic) && (
                <>
                  <br />
                  <em>{opening.titleItalic}</em>
                </>
              )}
            </h1>

            <p style={openingDescStyle}>
              {opening.desc}
            </p>
          </section>
        )}

        {/* 2. READING INDEX */}
        <nav className="reading-index" aria-label="Sommaire de cette page" style={navSecStyle}>
          <span>Dans cette page</span>
          {navLinks.map((link, idx) => (
            <a key={idx} href={link.url || link.href} style={navLinkStyle}>
              {link.label || link.text}
            </a>
          ))}
        </nav>

        {/* 3. CHAPTERS (01, 02, 03) */}
        {chapters.map((chap, idx) => (
          <section
            key={idx}
            className="page-text section"
            id={chap.id || `lecture-${idx + 1}`}
            style={chapSecStyle}
          >
            <h2 style={chapTitleStyle}>
              {chap.title}
            </h2>

            <div>
              {chap.image && (
                <div style={{ marginBottom: '18px', borderRadius: '6px', overflow: 'hidden' }}>
                  <img
                    src={chap.image}
                    alt={chap.imageAlt || chap.title}
                    style={{ width: '100%', maxHeight: '350px', objectFit: 'cover' }}
                  />
                </div>
              )}
              {chap.p1 && <p style={chapTextStyle}>{chap.p1}</p>}
              {chap.p2 && <p style={chapTextStyle}>{chap.p2}</p>}
            </div>
          </section>
        ))}

        {/* 4. CTA SECTION */}
        <section
          className="page-text section"
          id={cta.id || 'lecture-4'}
          style={ctaSecStyle}
        >
          <h2 style={ctaTitleStyle}>
            {cta.title}
          </h2>

          <div>
            {cta.image && (
              <div style={{ marginBottom: '18px', borderRadius: '6px', overflow: 'hidden' }}>
                <img
                  src={cta.image}
                  alt={cta.imageAlt || cta.title}
                  style={{ width: '100%', maxHeight: '350px', objectFit: 'cover' }}
                />
              </div>
            )}
            <p style={ctaDescStyle}>{cta.desc}</p>

            {cta.btnText && (
              <a
                className="button gold"
                href={cta.btnUrl || 'mailto:bonjour@indeoravoyages.com?subject=Conditions%20de%20vente%20de%20mon%20voyage'}
                style={ctaBtnStyle}
              >
                {cta.btnText}
              </a>
            )}
          </div>
        </section>

        {/* 5. WHY INDEORA */}
        <section
          className="why-indeora section"
          aria-label="Pourquoi voyager avec Indeora"
          style={whySecStyle}
        >
          <div className="why-heading">
            <div>
              <p className="eyebrow" style={whyEyebrowStyle}>
                {why.eyebrow}
              </p>

              <h2 style={whyTitleStyle}>
                {why.title_start || why.titleStart}{' '}
                {(why.title_em || why.titleItalic) && <em>{why.title_em || why.titleItalic}</em>}
              </h2>
            </div>

            {why.linkText && (
              <a className="text-link" href={why.linkUrl || '/a-propos'} style={whyLinkStyle}>
                {why.linkText}
              </a>
            )}
          </div>

          <div className="why-grid">
            {whyCards.map((card, idx) => (
              <article key={idx} style={whyArticleStyle}>
                {card.image ? (
                  <div
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      margin: '0 auto 12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '2px solid rgba(255,255,255,0.2)'
                    }}
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                ) : (
                  <span
                    className={`why-illustration ${card.iconClass || `why-illustration-${idx + 1}`}`}
                    aria-hidden="true"
                  ></span>
                )}

                <h3 style={whyBoxTitleStyle}>{card.title}</h3>
                <p style={whyBoxDescStyle}>{card.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
