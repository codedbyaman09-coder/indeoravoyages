function themeStyle(obj) {
  if (!obj) return undefined;
  const result = {};
  Object.entries(obj).forEach(([k, v]) => { if (v) result[k] = v; });
  return Object.keys(result).length > 0 ? result : undefined;
}

export default function Page({
  heroData,
  heroThemeData,
  postageData,
  postageThemeData,
  festivalIntroData,
  festivalIntroThemeData,
  seasonsData,
  seasonsThemeData,
  calendarData,
  calendarThemeData,
  practicalAdviceData,
  practicalAdviceThemeData,
  bonMomentData,
  bonMomentThemeData
}) {
  const hero = {
    eyebrow: "INSPIRATIONS DE VOYAGE EN INDE",
    title: "L'Inde se vit aussi\nau rythme de ses fêtes.",
    desc: "Histoires, rituels, musiques et saveurs : comprendre les festivals de l’Inde, puis choisir où et quand les découvrir",
    image: "/varanasi-opt-1600.webp",
    imageAlt: "L'Inde se vit aussi au rythme de ses fêtes.",
    breadcrumbs: "Festivals en Inde — inspirations de voyage",
    ...(heroData || {})
  };

  const postage = {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L'Inde commence là où les itinéraires s'arrêtent.",
    text: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.",
    ...(postageData || {})
  };

  const festivalIntro = {
    eyebrow: "FESTIVALS DE L'INDE · HISTOIRE ET VIE LOCALE",
    title: "Comprendre une fête, c'est\nentrer dans une culture.",
    para1: "En Inde, une fête peut réunir plusieurs histoires : un récit religieux, le retour d'une saison, un moment de l'histoire d'une communauté et les habitudes d'une famille. Les lumières de Diwali, les fleurs d'Onam ou les couleurs de Holi sont des signes visibles. Derrière eux, il y a des préparatifs, des savoir-faire, des repas et des gestes transmis. Les comprendre rend le voyage plus intéressant que la seule recherche d'une belle photographie.",
    para2: "Nos guides présentent dix célébrations, avec leur nom, leur sens, leurs origines et leurs façons d'être vécues. Ils distinguent les récits traditionnels des événements historiques et les pratiques religieuses des manifestations organisées. Les régions ne célèbrent pas toutes une fête de la même manière : choisir une ville, un quartier ou une rencontre familiale change l'expérience.",
    items: [
      { title: "Les saisons et les récoltes", text: "Uttarayan, Baisakhi et Onam relient la fête aux cycles de la nature et à la vie agricole. Le calendrier, la cuisine et les retrouvailles permettent de lire ces liens, même lors d'une célébration en ville." },
      { title: "Les récits et la foi", text: "Holi, Diwali, Durga Puja et Buddha Purnima donnent une place aux récits et à la dévotion. Les temples, les maisons et les lieux de pèlerinage proposent des expériences différentes, avec leurs règles propres." },
      { title: "Les arts et les rencontres", text: "Le Festival du désert, la foire de Pushkar et la Journée du yoga font découvrir des pratiques dans des cadres très différents. Un événement culturel, une foire et une journée internationale n'ont pas la même origine." }
    ],
    ...(festivalIntroData || {})
  };

  const defaultSeasons = {
    janvier: {
      eyebrow: "JANVIER",
      title: "L’année commence en couleurs.",
      cards: [
        { image: "/holi-opt-960.webp", imageAlt: "Holi, le printemps en couleurs", eyebrow: "Février–mars · Rajasthan & Inde du Nord", title: "Holi, le printemps en couleurs", desc: "La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations.", link: "/holi" },
        { image: "/detail-rhythm.jpg", imageAlt: "Ahmedabad, le ciel en fête", eyebrow: "Janvier · Gujarat", title: "Ahmedabad, le ciel en fête", desc: "Les cerfs-volants transforment le ciel d’Ahmedabad autour d’Uttarayan. Le regard se porte vers les toits, les ateliers et les gestes de ceux qui préparent la fête.", link: "/cerfs-volants" },
        { image: "/jaipur-opt-960.webp", imageAlt: "Le désert se met à chanter", eyebrow: "Hiver · Jaisalmer & Rajasthan", title: "Le désert se met à chanter", desc: "La culture du désert se raconte à travers ses musiques, ses costumes et ses rassemblements. Une occasion de découvrir le Rajasthan sous un autre angle.", link: "/desert-festival" }
      ]
    },
    avril: {
      eyebrow: "AVRIL",
      title: "Le temps des traditions vivantes.",
      cards: [
        { image: "/artisan-reference-opt-946.webp", imageAlt: "Baisakhi, le Punjab en fête", eyebrow: "Avril · Punjab", title: "Baisakhi, le Punjab en fête", desc: "Une fête liée aux récoltes et à l’histoire sikhe, qui invite à découvrir le Punjab et Amritsar avec un regard attentif.", link: "/baisakhi" },
        { image: "/varanasi-opt-960.webp", imageAlt: "Bodhgaya, au temps du Bouddha", eyebrow: "Avril–mai · Bihar & Sarnath", title: "Bodhgaya, au temps du Bouddha", desc: "Buddha Purnima rassemble les pratiquants autour de lieux essentiels de la tradition bouddhique. Le voyage invite à comprendre et à observer.", link: "/buddha-purnima" },
        { image: "/rishikesh-source-opt-960.webp", imageAlt: "Pratique du yoga face au Gange à Rishikesh", eyebrow: "Juin · Rishikesh", title: "Le yoga au bord du Gange", desc: "Un temps pour découvrir la pratique du yoga dans son contexte indien, au-delà d’une simple séance.", link: "/yoga-day" }
      ]
    },
    juillet: {
      eyebrow: "JUILLET",
      title: "La nature et les cultures en fête.",
      cards: [
        { image: "/kerala-opt-960.webp", imageAlt: "Onam, le Kerala en partage", eyebrow: "Août–septembre · Kerala", title: "Onam, le Kerala en partage", desc: "Au Kerala, Onam réunit traditions, décors floraux et repas de fête. Une découverte de la culture locale à travers ses gestes et ses saveurs.", link: "/onam" }
      ]
    },
    octobre: {
      eyebrow: "OCTOBRE",
      title: "La saison des lumières.",
      cards: [
        { image: "/artisan-reference-opt-946.webp", imageAlt: "Kolkata, l’énergie de Durga Puja", eyebrow: "Septembre–octobre · Bengale", title: "Kolkata, l’énergie de Durga Puja", desc: "Les créations éphémères, les quartiers et la vie collective donnent à Kolkata une atmosphère particulière pendant Durga Puja.", link: "/durga-puja" },
        { image: "/varanasi-opt-960.webp", imageAlt: "Diwali, une Inde de lumière", eyebrow: "Octobre–novembre · Plusieurs régions de l’Inde", title: "Diwali, une Inde de lumière", desc: "La fête des lumières se déploie dans les maisons, les rues et les lieux de pratique. Ses traditions varient selon les régions.", link: "/diwali" },
        { image: "/jaipur-opt-960.webp", imageAlt: "Pushkar, le Rajasthan se rassemble", eyebrow: "Automne · Pushkar & Rajasthan", title: "Pushkar, le Rajasthan se rassemble", desc: "La foire et le pèlerinage de Pushkar réunissent plusieurs facettes du Rajasthan. Le voyage demande de distinguer les manifestations et les temps religieux.", link: "/pushkar" }
      ]
    }
  };

  const seasons = {
    janvier: { ...defaultSeasons.janvier, ...(seasonsData?.janvier || {}) },
    avril: { ...defaultSeasons.avril, ...(seasonsData?.avril || {}) },
    juillet: { ...defaultSeasons.juillet, ...(seasonsData?.juillet || {}) },
    octobre: { ...defaultSeasons.octobre, ...(seasonsData?.octobre || {}) },
  };

  const ht = heroThemeData || {};
  const pt = postageThemeData || {};
  const fit = festivalIntroThemeData || {};
  const st = seasonsThemeData || {};
  const ct = calendarThemeData || {};
  const pat = practicalAdviceThemeData || {};
  const bmt = bonMomentThemeData || {};

  const defaultCalendarRows = [
    { festival: 'Holi', period: 'Février–mars', where: 'Rajasthan, Braj et Inde du Nord', link: '/holi' },
    { festival: 'Uttarayan', period: 'Autour du 14 janvier', where: 'Ahmedabad et Gujarat', link: '/cerfs-volants' },
    { festival: 'Le Festival du désert de Jaisalmer', period: "Janvier–février, selon l'édition", where: 'Jaisalmer et dunes de Sam', link: '/desert-festival' },
    { festival: 'Baisakhi / Vaisakhi', period: 'Autour du 13–14 avril', where: 'Punjab - Amritsar, Anandpur Sahib, Talwandi Sabo', link: '/baisakhi' },
    { festival: 'Buddha Purnima', period: 'Avril–mai, selon la pleine lune', where: 'Bodhgaya, Sarnath et lieux bouddhiques', link: '/buddha-purnima' },
    { festival: 'La Journée internationale du yoga', period: '21 juin, chaque année', where: "Rishikesh et de nombreuses villes de l'Inde", link: '/yoga-day' },
    { festival: 'Onam', period: 'Août–septembre · mois de Chingam', where: 'Kerala', link: '/onam' },
    { festival: 'Durga Puja', period: 'Septembre–octobre', where: 'Kolkata et Bengale occidental', link: '/durga-puja' },
    { festival: 'Diwali / Deepavali', period: 'Octobre–novembre', where: "Plusieurs régions de l'Inde", link: '/diwali' },
    { festival: 'La foire de Pushkar', period: 'Octobre–novembre · période de Kartik Purnima', where: "Pushkar, près d'Ajmer au Rajasthan", link: '/pushkar' },
  ];
  const cal = {
    eyebrow: 'CHOISIR SA PÉRIODE',
    title: 'Le calendrier : un repère, pas une date unique.',
    intro: "Plusieurs fêtes suivent un calendrier lunaire ou régional : elles changent de date dans notre calendrier d'une année à l'autre. Une célébration peut aussi commencer avant le jour férié et se poursuivre après. Les périodes ci-dessous servent à préparer un projet ; elles ne remplacent pas le programme officiel de votre année.",
    caption: 'Périodes habituelles des dix célébrations présentées',
    note: "Uttarayan est généralement lié à la mi-janvier ; la Journée internationale du yoga a lieu le 21 juin. Pour les autres rendez-vous, vérifiez la date religieuse et, séparément, celle des manifestations publiques. Les courses de bateaux, les concerts ou la présence des animaux à Pushkar peuvent avoir un calendrier différent du temps fort de la fête.",
    rows: defaultCalendarRows,
    ...(calendarData || {}),
  };

  const pa = {
    eyebrow: 'ASSISTER, COMPRENDRE, PARTICIPER',
    title: 'Choisir la rencontre qui vous ressemble.',
    items: [
      { title: "Une cérémonie, une foule ou un moment en petit comité ?", text: "La réponse change le programme. Pour écouter des récits et poser des questions, une rencontre préparée ou un parcours avec un guide local est souvent plus adapté qu'un grand rassemblement. Pour découvrir l'énergie d'une ville en fête, choisissez un quartier et un horaire précis, avec du temps pour sortir de la foule. Il est possible de regarder sans participer à un rite." },
      { title: "Combien de temps prévoir ?", text: "Gardez une marge autour du jour principal. Les préparatifs, un atelier ou un marché peuvent être aussi intéressants que la cérémonie elle-même. Les déplacements prennent parfois plus de temps et les hébergements les mieux situés se remplissent. Évitez d'arriver juste avant un rendez-vous important ou de réserver un transfert serré immédiatement après." },
      { title: "Photographier et partager avec respect", text: "Demandez l'accord des personnes, notamment dans les ateliers, les maisons et près des espaces de prière. Un accès public ne signifie pas que chaque geste peut être photographié. Ne bloquez pas les passages pour obtenir une image et respectez les consignes sur les chaussures, la tenue, le flash ou les appareils." },
      { title: "Avec des enfants ou un besoin de calme", text: "Privilégiez une sortie courte, un point de retour simple et un espace où se reposer. Précisez les besoins de mobilité, les allergies et la sensibilité au bruit avant de choisir l'événement." }
    ],
    footerTitle: 'Vérifier les programmes à la source',
    footerText: "Les pages ci-dessous expliquent le sens des célébrations. Pour les horaires, les accès et les dates de l'édition, consultez aussi les organismes officiels.",
    links: [
      { label: 'Indian Culture · Festivals of India', url: '#' },
      { label: 'Incredible India · fêtes et événements', url: '#' },
      { label: 'Rajasthan Tourism · Pushkar', url: '#' },
    ],
    ...(practicalAdviceData || {}),
  };

  const bm = {
    title: 'Choisir le bon moment.',
    para1: "Vous souhaitez voyager pendant Holi, Diwali ou une fête régionale ? Dites-nous ce qui vous attire : une célébration intime, un événement public, la photographie ou une rencontre culturelle.",
    para2: "La période, les dates officielles et le niveau d'affluence guideront notre proposition. Nous gardons de la souplesse pour que la fête trouve sa juste place dans votre voyage.",
    ...(bonMomentData || {}),
  };


  const heroTitleLines = hero.title ? hero.title.split('\n') : ["L'Inde se vit aussi", "au rythme de ses fêtes."];

  const seasonKeys = [
    { key: 'janvier', label: 'Janvier à mars', id: 'janvier' },
    { key: 'avril', label: 'Avril à juin', id: 'avril' },
    { key: 'juillet', label: 'Juillet à septembre', id: 'juillet' },
    { key: 'octobre', label: 'Octobre à décembre', id: 'octobre' }
  ];

  return (
    <>
      <a className="skip-link" href="#main-content">Aller au contenu</a>
      <main id="main-content">
        <section className="page-hero" style={themeStyle(ht.section)}>
          <nav className="hero-breadcrumbs" aria-label="Fil d’Ariane" style={themeStyle(ht.breadcrumbs)}>
            <a href="/" style={ht.breadcrumbs?.color ? { color: ht.breadcrumbs.color } : undefined}>Accueil</a>
            <span style={ht.breadcrumbs?.color ? { color: ht.breadcrumbs.color } : undefined}>/</span>
            <span style={ht.breadcrumbs?.color ? { color: ht.breadcrumbs.color } : undefined}>{hero.breadcrumbs}</span>
          </nav>
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width="1936"
            height="1288"
            decoding="async"
            fetchPriority="high"
            srcSet={`${hero.image.replace('-opt-1600', '-opt-480')} 479w, ${hero.image.replace('-opt-1600', '-opt-960')} 960w, ${hero.image} 1599w`}
            sizes="100vw"
            style={themeStyle(ht.image)}
          />
          <div style={themeStyle(ht.content)}>
            <p className="eyebrow" style={themeStyle(ht.eyebrow)}>{hero.eyebrow}</p>
            <h1 style={themeStyle(ht.title)}>
              {heroTitleLines[0]}
              {heroTitleLines.length > 1 && <><br /><em style={{ color: 'inherit' }}>{heroTitleLines[1]}</em></>}
            </h1>
            <p style={themeStyle(ht.desc)}>{hero.desc}</p>
          </div>
        </section>
        <section className="postage-strip" aria-label="Notre signature" style={themeStyle(pt.section)}>
          <div className="postage-copy" style={themeStyle(pt.copy)}>
            <p className="eyebrow" style={themeStyle(pt.eyebrow)}>{postage.eyebrow}</p>
            <h2 style={themeStyle(pt.title)}>{postage.title}</h2>
            <p style={themeStyle(pt.text || pt.desc)}>{postage.text || postage.desc}</p>
          </div>
          <div className="postage-seal original-indeora-stamp" aria-hidden="true" style={themeStyle(pt.seal)}>
          </div>
        </section>
        <section className="festival-intro section" aria-label="Comprendre les fêtes indiennes" style={themeStyle(fit.section)}>
          <div className="fi-left" style={themeStyle(fit.left)}>
            <p className="eyebrow" style={themeStyle(fit.eyebrow)}>{festivalIntro.eyebrow}</p>
            <h2 style={themeStyle(fit.title)}>
              {festivalIntro.title ? (
                festivalIntro.title.split('\n').map((line, i, arr) => (
                  <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
                ))
              ) : (
                <>Comprendre une fête, c'est<br />entrer dans une culture.</>
              )}
            </h2>
            <p style={themeStyle(fit.para || fit.itemText)}>{festivalIntro.para1}</p>
            <p style={themeStyle(fit.para || fit.itemText)}>{festivalIntro.para2}</p>
          </div>
          <div className="fi-right" style={themeStyle(fit.right)}>
            {(festivalIntro.items || []).map((item, i) => (
              <div key={i} className="fi-item" style={themeStyle(fit.item)}>
                <h3 style={themeStyle(fit.itemTitle)}>{item.title}</h3>
                <p style={themeStyle(fit.itemText || fit.para)}>{item.text}</p>
              </div>
            ))}
          </div>
          <style>{`
            .festival-intro {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 70px;
              padding-top: 90px;
              padding-bottom: 70px;
              background: #fff;
              color: #242727;
              max-width: 1240px;
              margin: 0 auto;
              padding-left: 5vw;
              padding-right: 5vw;
              box-sizing: border-box;
            }
            .festival-intro .fi-left {
              max-width: 560px;
            }
            .festival-intro .eyebrow {
              color: #c6a86d;
              font-size: 12px;
              font-weight: 600;
              letter-spacing: 1.5px;
              margin-bottom: 24px;
              text-transform: uppercase;
              font-family: inherit;
            }
            .festival-intro h2 {
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              line-height: 1.2;
              letter-spacing: -0.5px;
              margin: 0 0 32px;
              color: #242727;
              white-space: pre-line;
            }
            .festival-intro .fi-left p {
              font-size: 15px;
              line-height: 1.75;
              color: #555d55;
              margin: 0 0 20px;
              font-family: "DM Sans", sans-serif;
            }
            .festival-intro .fi-left p:last-child {
              margin-bottom: 0;
            }
            .festival-intro .fi-right {
              display: flex;
              flex-direction: column;
            }
            .festival-intro .fi-item {
              padding: 26px 0;
              border-bottom: 1px solid #e3e3da;
            }
            .festival-intro .fi-item:first-child {
              padding-top: 0;
            }
            .festival-intro .fi-item:last-child {
              border-bottom: none;
              padding-bottom: 0;
            }
            .festival-intro .fi-item h3 {
              font-family: "Playfair Display", serif;
              font-size: 20px;
              font-weight: 400;
              color: #242727;
              margin: 0 0 12px;
              line-height: 1.3;
            }
            .festival-intro .fi-item p {
              font-size: 14px;
              line-height: 1.7;
              color: #555d55;
              margin: 0;
              font-family: "DM Sans", sans-serif;
            }
            @media (max-width: 900px) {
              .festival-intro {
                grid-template-columns: 1fr;
                gap: 50px;
                padding-top: 50px;
                padding-bottom: 40px;
              }
              .festival-intro .fi-left {
                max-width: 100%;
              }
              .festival-intro h2 {
                font-size: 34px;
              }
            }
          `}</style>
        </section>
        <nav className="season-nav" aria-label="Choisir une saison" style={themeStyle(st.seasonNav)}>
          {seasonKeys.map(s => (
            <a key={s.key} href={`#${s.id}`} style={themeStyle(st.seasonNavLinks)}>
              {s.label}
            </a>
          ))}
        </nav>
        {seasonKeys.map(s => {
          const sData = seasons[s.key] || {};
          const cards = sData.cards || [];
          return (
            <section key={s.key} className="section festival-season" id={s.id} style={themeStyle(st.seasonSection)}>
              <p className="eyebrow" style={themeStyle(st.seasonEyebrow)}>{sData.eyebrow}</p>
              <h2 style={themeStyle(st.seasonTitle)}>{sData.title}</h2>
              <div className="page-cards" style={themeStyle(st.cardsContainer)}>
                {cards.map((card, idx) => (
                  <article key={idx} className="festival-journal-row" style={themeStyle(st.card)}>
                    <a href={card.link || '#'} style={themeStyle(st.cardImageWrapper)}>
                      <img
                        src={card.image || '/detail-rhythm.jpg'}
                        alt={card.imageAlt || card.title || ''}
                        loading="lazy"
                        width="1920"
                        height="1280"
                        decoding="async"
                        style={themeStyle(st.cardImage)}
                      />
                    </a>
                    <div style={themeStyle(st.cardContent)}>
                      {card.eyebrow && <p className="eyebrow" style={themeStyle(st.cardEyebrow)}>{card.eyebrow}</p>}
                      <h3 style={themeStyle(st.cardTitle)}>{card.title}</h3>
                      <p style={themeStyle(st.cardDesc)}>{card.desc}</p>
                      <a className="text-link" href={card.link || '#'} style={themeStyle(st.cardLink)}>Découvrir cette inspiration</a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
        <section className="calendar-section section" style={themeStyle(ct.section)}>
          <p className="eyebrow" style={themeStyle(ct.eyebrow)}>{cal.eyebrow || 'CHOISIR SA PÉRIODE'}</p>
          <h2 style={themeStyle(ct.title)}>{cal.title || 'Le calendrier : un repère, pas une date unique.'}</h2>
          <p style={themeStyle(ct.intro)}>{cal.intro || 'Plusieurs fêtes suivent un calendrier lunaire ou régional : elles changent de date dans notre calendrier d\'une année à l\'autre. Une célébration peut aussi commencer avant le jour férié et se poursuivre après. Les périodes ci-dessous servent à préparer un projet ; elles ne remplacent pas le programme officiel de votre année.'}</p>

          <div className="calendar-table-container" style={themeStyle(ct.tableContainer)}>
            <table className="calendar-table" style={themeStyle(ct.table)}>
              <caption className="table-caption" style={themeStyle(ct.caption)}>{cal.caption || 'Périodes habituelles des dix célébrations présentées'}</caption>
              <thead>
                <tr>
                  <th style={themeStyle(ct.th)}>Fête ou événement</th>
                  <th style={themeStyle(ct.th)}>Période</th>
                  <th style={themeStyle(ct.th)}>Où la découvrir</th>
                </tr>
              </thead>
              <tbody>
                {(cal.rows || []).map((row, i) => (
                  <tr key={i} style={themeStyle(ct.tr)}>
                    <td style={themeStyle(ct.tdFestival)}><a href={row.link || '#'} style={themeStyle(ct.tdLink)}>{row.festival}</a></td>
                    <td style={themeStyle(ct.td)}>{row.period}</td>
                    <td style={themeStyle(ct.td)}>{row.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="calendar-note" style={themeStyle(ct.note)}>
            {cal.note || 'Uttarayan est généralement lié à la mi-janvier ; la Journée internationale du yoga a lieu le 21 juin. Pour les autres rendez-vous, vérifiez la date religieuse et, séparément, celle des manifestations publiques. Les courses de bateaux, les concerts ou la présence des animaux à Pushkar peuvent avoir un calendrier différent du temps fort de la fête.'}
          </p>
          <style>{`
            .calendar-section {
              max-width: 1200px;
              margin: 0 auto;
              padding: 80px 5vw;
              background: #fff;
            }
            .calendar-section .eyebrow {
              color: #c6a86d;
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 1.5px;
              margin-bottom: 24px;
              text-transform: uppercase;
            }
            .calendar-section h2 {
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              line-height: 1.15;
              letter-spacing: -1px;
              margin-bottom: 24px;
              color: #242727;
            }
            .calendar-section > p {
              font-size: 16px;
              line-height: 1.8;
              color: #555d55;
              margin-bottom: 40px;
              max-width: 1000px;
            }
            .calendar-table-container {
              margin-bottom: 40px;
            }
            .table-caption {
              text-align: center;
              color: #767676;
              font-size: 14px;
              padding-bottom: 16px;
              white-space: nowrap;
            }
            .calendar-table {
              width: 100%;
              border-collapse: collapse;
              text-align: left;
            }
            .calendar-table th, .calendar-table td {
              padding: 20px 24px;
              border-bottom: 1px solid #e3e3da;
              font-size: 15px;
              color: #555d55;
            }
            .calendar-table td:first-child, .calendar-table td:first-child a {
              color: #80612f;
              text-decoration: none;
            }
            .calendar-table td:first-child a:hover {
              text-decoration: underline;
            }
            .calendar-table th {
              background-color: #f7f7f3;
              font-weight: 600;
              color: #242727;
            }
            .calendar-note {
              font-size: 14px;
              line-height: 1.7;
              color: #767676;
              max-width: 1000px;
            }
            @media (max-width: 900px) {
              .calendar-section {
                padding: 60px 5vw;
              }
              .calendar-section h2 {
                font-size: 34px;
              }
              .table-caption {
                white-space: normal;
              }
              .calendar-table th, .calendar-table td {
                padding: 16px 12px;
                font-size: 14px;
              }
            }
          `}</style>
        </section>
        <section className="practical-advice-section section" style={themeStyle(pat.section)}>
          <div className="pa-header" style={themeStyle(pat.header)}>
            <p className="eyebrow" style={themeStyle(pat.eyebrow)}>{pa.eyebrow}</p>
            <h2 style={themeStyle(pat.title)}>{pa.title}</h2>
          </div>

          <div className="pa-grid" style={themeStyle(pat.grid)}>
            {(pa.items || []).map((item, i) => (
              <div key={i} className="pa-item" style={themeStyle(pat.item)}>
                <h3 style={themeStyle(pat.itemTitle)}>{item.title}</h3>
                <p style={themeStyle(pat.itemText)}>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="pa-footer-item" style={themeStyle(pat.footerItem)}>
            <h3 style={themeStyle(pat.footerTitle)}>{pa.footerTitle}</h3>
            <p style={themeStyle(pat.footerText)}>{pa.footerText}</p>
          </div>

          <div className="pa-links-container" style={themeStyle(pat.linksContainer)}>
            {(pa.links || []).map((link, i) => (
              <a key={i} href={link.url || '#'} style={themeStyle(pat.link)}>{link.label}</a>
            ))}
          </div>

          <style>{`
            .practical-advice-section {
              max-width: 1200px;
              margin: 0 auto;
              padding: 80px 5vw;
              background: #fff;
            }
            .pa-header {
              margin-bottom: 40px;
            }
            .practical-advice-section .eyebrow {
              color: #c6a86d;
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 1.5px;
              margin-bottom: 24px;
              text-transform: uppercase;
            }
            .practical-advice-section h2 {
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              line-height: 1.15;
              letter-spacing: -1px;
              color: #242727;
              margin-bottom: 0;
            }
            .pa-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 0 60px;
            }
            .pa-item {
              padding: 30px 0;
              border-top: 1px solid #e3e3da;
            }
            .pa-footer-item {
              padding: 30px 0;
              border-top: 1px solid #e3e3da;
            }
            .practical-advice-section h3 {
              font-family: "Playfair Display", serif;
              font-size: 20px;
              font-weight: 400;
              color: #242727;
              margin-bottom: 16px;
            }
            .practical-advice-section p {
              font-size: 15px;
              line-height: 1.7;
              color: #555d55;
              margin: 0;
            }
            .pa-links-container {
              padding-top: 20px;
              border-top: 1px solid #e3e3da;
              display: flex;
              flex-wrap: wrap;
              gap: 24px;
            }
            .pa-links-container a {
              font-size: 14px;
              color: #80612f;
              text-decoration: none;
            }
            .pa-links-container a:hover {
              text-decoration: underline;
            }
            @media (max-width: 900px) {
              .practical-advice-section {
                padding: 60px 5vw;
              }
              .pa-grid {
                grid-template-columns: 1fr;
                gap: 0;
              }
              .practical-advice-section h2 {
                font-size: 34px;
              }
            }
          `}</style>
        </section>
        <section className="bon-moment-section section" style={themeStyle(bmt.section)}>
          <div className="bm-container" style={themeStyle(bmt.container)}>
            <h2 style={themeStyle(bmt.title)}>{bm.title}</h2>
            <div className="bm-text" style={themeStyle(bmt.textBlock)}>
              <p style={themeStyle(bmt.para)}>{bm.para1}</p>
              <p style={themeStyle(bmt.para)}>{bm.para2}</p>
            </div>
          </div>
          <style>{`
            .bon-moment-section {
              background-color: #fff;
              padding: 80px 5vw;
            }
            .bm-container {
              max-width: 1200px;
              margin: 0 auto;
              display: flex;
              gap: 8vw;
              align-items: flex-start;
            }
            .bm-container h2 {
              font-family: "Playfair Display", serif;
              font-size: 42px;
              font-weight: 400;
              color: #242727;
              flex: 0 0 40%;
              margin: 0;
            }
            .bm-text {
              flex: 1;
            }
            .bm-text p {
              font-size: 16px;
              line-height: 1.8;
              color: #555d55;
              margin-top: 0;
              margin-bottom: 24px;
            }
            .bm-text p:last-child {
              margin-bottom: 0;
            }
            @media (max-width: 900px) {
              .bon-moment-section {
                padding: 60px 5vw;
              }
              .bm-container {
                flex-direction: column;
                gap: 30px;
              }
              .bm-container h2 {
                font-size: 34px;
              }
            }
          `}</style>
        </section>
        <section className="page-cta section" style={{ borderTop: "1px solid #80612f" }}>
          <p className="eyebrow">LA SUITE S’ÉCRIT AVEC VOUS</p>
          <h2>Et si nous en parlions ?</h2>
          <p>Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.</p>
          <a className="button gold" href="/creer-mon-voyage?envie=Un%20voyage%20autour%20des%20festivals">Créons votre voyage</a>
        </section>
        <section className="why-indeora section" aria-label="Pourquoi voyager avec Indeora">
          <div className="why-heading">
            <div>
              <p className="eyebrow">L’ATTENTION INDEORA</p>
              <h2>Pourquoi voyager
                <em>avec Indeora ?</em>
              </h2>
            </div>
            <a className="text-link" href="/a-propos">Rencontrer notre équipe →</a>
          </div>
          <div className="why-grid">
            <article>
              <span className="why-illustration why-illustration-1" aria-hidden="true">
              </span>
              <h3>Experts locaux</h3>
              <p>Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.</p>
            </article>
            <article>
              <span className="why-illustration why-illustration-2" aria-hidden="true">
              </span>
              <h3>Voyages sur mesure</h3>
              <p>Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.</p>
            </article>
            <article>
              <span className="why-illustration why-illustration-3" aria-hidden="true">
              </span>
              <h3>Guides privés</h3>
              <p>Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.</p>
            </article>
            <article>
              <span className="why-illustration why-illustration-4" aria-hidden="true">
              </span>
              <h3>Assistance voyage 24h/24 et 7j/7</h3>
              <p>Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.</p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
