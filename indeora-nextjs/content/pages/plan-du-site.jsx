import React from 'react';

export default function Content({
  heroData,
  heroTheme,
  linksData,
  linksTheme,
  whyData,
  whyTheme
}) {
  // 1. HERO DEFAULT DATA
  const defaultHero = {
    breadcrumbHome: 'Accueil',
    breadcrumbText: 'Plan du site Indeora Voyages',
    eyebrow: 'PLAN DU SITE',
    title: 'Tous les chemins\nvers votre voyage.',
    titleItalic: 'vers votre voyage.',
    desc: 'Destinations, itinéraires, inspirations et conseils : retrouvez chaque page Indeora.',
    image: '',
    imageAlt: 'Plan du site Indeora'
  };
  const hero = { ...defaultHero, ...heroData };

  // 2. SITEMAP LINKS
  const defaultLinks = [
    { label: 'Votre agence locale', url: '/a-propos' },
    { label: 'Baisakhi, le Punjab en fête — voyage autour des festivals en Inde', url: '/baisakhi' },
    { label: 'Bodhgaya, au temps du Bouddha — voyage autour des festivals en Inde', url: '/buddha-purnima' },
    { label: 'Ahmedabad, le ciel en fête — voyage autour des festivals en Inde', url: '/cerfs-volants' },
    { label: 'Conditions de voyage', url: '/conditions-de-voyage' },
    { label: 'Conseils pratiques', url: '/conseils-pratiques' },
    { label: 'Créer mon voyage', url: '/creer-mon-voyage' },
    { label: 'Le désert se met à chanter — voyage autour des festivals en Inde', url: '/desert-festival' },
    { label: 'Destinations en Inde — Rajasthan, Kerala, Ladakh et Gange', url: '/destinations' },
    { label: 'Diwali, une Inde de lumière — voyage autour des festivals en Inde', url: '/diwali' },
    { label: 'Kolkata, l’énergie de Durga Puja — voyage autour des festivals en Inde', url: '/durga-puja' },
    { label: 'L’Esprit Indeora', url: '/esprit-indeora' },
    { label: 'Expériences en Inde — rencontres, saveurs et nature', url: '/experiences' },
    { label: 'Questions fréquentes', url: '/faq' },
    { label: 'Du Gange au Bengale — voyage sur mesure en Inde', url: '/gange-bengale' },
    { label: 'Voyage Rishikesh · Varanasi · Bengale — circuit privé sur mesure', url: '/gange-spiritualite' },
    { label: 'Hôtels de charme en Inde', url: '/hebergements-charme' },
    { label: 'Voyage Ladakh · Himalaya — circuit privé sur mesure', url: '/himalaya-ladakh' },
    { label: 'Holi, le printemps en couleurs — voyage autour des festivals en Inde', url: '/holi' },
    { label: 'Voyage Forteresses, villes peintes et routes du désert. — circuit privé sur mesure', url: '/inde-du-nord' },
    { label: 'Voyage Tamil Nadu · Kerala · Karnataka — circuit privé sur mesure', url: '/inde-du-sud' },
    { label: 'Indeora Voyages · Votre passage vers l’Inde', url: '/' },
    { label: 'Festivals en Inde — inspirations de voyage', url: '/inspirations' },
    { label: 'Le Karnataka, terres de royaumes — voyage sur mesure en Inde', url: '/karnataka' },
    { label: 'Le Kerala, prendre soin autrement — voyage sur mesure en Inde', url: '/kerala-bien-etre' },
    { label: 'Le Ladakh, l’essentiel — voyage sur mesure en Inde', url: '/ladakh-essentiel' },
    { label: 'Vers le Ladakh, par la route — voyage sur mesure en Inde', url: '/ladakh-route' },
    { label: 'Onam, le Kerala en partage — voyage autour des festivals en Inde', url: '/onam' },
    { label: 'Les parfums du Sud.', url: '/parfums-du-sud' },
    { label: 'Votre premier voyage en Inde', url: '/premier-voyage-inde' },
    { label: 'Pushkar, le Rajasthan se rassemble — voyage autour des festivals en Inde', url: '/pushkar' },
    { label: 'Quand partir en Inde ?', url: '/quand-partir-inde' },
    { label: 'Le Rajasthan, à hauteur de village — voyage sur mesure en Inde', url: '/rajasthan-rural' },
    { label: 'De palais en villages.', url: '/rajasthan' },
    { label: 'Rencontres avec les artisans en Inde', url: '/rencontres-artisans' },
    { label: 'Safaris et voyages nature en Inde', url: '/safaris-inde' },
    { label: 'Cuisine et découvertes en Inde', url: '/saveurs-inde' },
    { label: 'Aux sources du Gange — voyage sur mesure en Inde', url: '/sources-gange' },
    { label: 'Sur les pas du Bouddha — voyage sur mesure en Inde', url: '/sur-les-pas-bouddha' },
    { label: 'Le Taj Mahal & les tigres.', url: '/triangle-or-tigres' },
    { label: 'Voyage en Inde avec chauffeur privé', url: '/voyage-chauffeur' },
    { label: 'Voyager en Inde en famille', url: '/voyage-famille-inde' },
    { label: 'Voyage sur mesure en Inde — agence locale francophone', url: '/voyage-sur-mesure' },
    { label: 'Nos voyages', url: '/voyages' },
    { label: 'Yoga & Ayurveda', url: '/yoga-ayurveda' },
    { label: 'Le yoga au bord du Gange — voyage autour des festivals en Inde', url: '/yoga-day' }
  ];
  const links = Array.isArray(linksData) && linksData.length > 0 ? linksData : defaultLinks;

  // 3. WHY INDEORA DEFAULT DATA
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

  // Styles from Theme
  const heroSecStyle = heroTheme?.section || {};
  const heroImageStyle = heroTheme?.image || {};
  const heroEyebrowStyle = heroTheme?.eyebrow || {};
  const heroTitleStyle = heroTheme?.title || {};
  const heroDescStyle = heroTheme?.desc || {};

  const linksSecStyle = linksTheme?.section || {};
  const linksGridStyle = linksTheme?.grid || {};
  const linksItemStyle = linksTheme?.link || {};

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

  const hasHeroImage = Boolean(hero.image);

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
              ...heroSecStyle
            }}
          >
            <img
              src={hero.image}
              alt={hero.imageAlt || 'Plan du site'}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                ...heroImageStyle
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
                <a href="/">{hero.breadcrumbHome || 'Accueil'}</a>
                <span>/</span>
                <span>{hero.breadcrumbText || 'Plan du site Indeora Voyages'}</span>
              </nav>

              <p className="eyebrow" style={{ color: '#f6d398', fontSize: '12px', letterSpacing: '2px', marginBottom: '18px', ...heroEyebrowStyle }}>
                {hero.eyebrow}
              </p>

              <h1 style={{ color: '#fff8e9', fontSize: 'clamp(42px, 5vw, 68px)', lineHeight: 1.1, margin: '0 0 20px', ...heroTitleStyle }}>
                {hero.title ? (
                  hero.title.split('\n').map((line, idx) => (
                    <span key={idx}>
                      {idx > 0 && <br />}
                      {idx === 1 ? <em>{line}</em> : line}
                    </span>
                  ))
                ) : (
                  <>
                    Tous les chemins<br />
                    <em>vers votre voyage.</em>
                  </>
                )}
              </h1>

              <p style={{ color: '#fff8e9', fontSize: '18px', lineHeight: 1.8, maxWidth: '670px', margin: 0, ...heroDescStyle }}>
                {hero.desc}
              </p>
            </div>
          </section>
        ) : (
          <section className="page-opening section" style={heroSecStyle}>
            <div className="breadcrumbs">
              <a href="/">{hero.breadcrumbHome || 'Accueil'}</a>
              <span>/</span>
              <span>{hero.breadcrumbText || 'Plan du site Indeora Voyages'}</span>
            </div>

            <p className="eyebrow" style={heroEyebrowStyle}>
              {hero.eyebrow}
            </p>

            <h1 style={heroTitleStyle}>
              {hero.title ? (
                hero.title.split('\n').map((line, idx) => (
                  <span key={idx}>
                    {idx > 0 && <br />}
                    {idx === 1 ? <em>{line}</em> : line}
                  </span>
                ))
              ) : (
                <>
                  Tous les chemins<br />
                  <em>vers votre voyage.</em>
                </>
              )}
            </h1>

            <p style={heroDescStyle}>
              {hero.desc}
            </p>
          </section>
        )}

        {/* 2. SITEMAP DIRECTORY LINKS */}
        <section className="section sitemap-directory" style={linksSecStyle}>
          <div style={linksGridStyle}>
            {links.map((item, idx) => (
              <a key={idx} href={item.url || item.href} style={linksItemStyle}>
                {item.label || item.text}
              </a>
            ))}
          </div>
        </section>

        {/* 3. WHY INDEORA SECTION */}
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
                {why.title_start}{' '}
                {why.title_em && <em>{why.title_em}</em>}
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
