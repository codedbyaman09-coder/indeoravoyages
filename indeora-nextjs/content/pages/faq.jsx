import React from 'react';

export default function Content({
  heroData,
  heroTheme,
  questionsData,
  questionsTheme,
  ctaData,
  ctaTheme,
  secondFaqData,
  secondFaqTheme,
  whyData,
  whyTheme
}) {
  // 1. HERO SECTION DEFAULT DATA
  const defaultHero = {
    breadcrumbHome: 'Accueil',
    breadcrumbText: 'Questions fréquentes',
    image: '/kerala-opt-1600.webp',
    imageAlt: 'Une barque dans les backwaters du Kerala',
    eyebrow: 'VOS QUESTIONS, NOS REPÈRES',
    title: 'Partir avec\nles idées claires.',
    desc: 'Voici les premières réponses pour préparer votre projet. Pour votre situation précise, échangeons directement.',
    caption: 'PRÉPARER EN TOUTE SÉRÉNITÉ'
  };
  const hero = { ...defaultHero, ...heroData };

  // 2. PRINCIPAL FAQ (12 Questions)
  const defaultQuestions = [
    {
      q: 'Comment se construit mon voyage ?',
      a: 'Nous commençons par vos dates, votre durée, vos envies et votre budget. Nous préparons ensuite une proposition, puis l’ajustons avec vous.'
    },
    {
      q: 'Les circuits ont-ils des départs fixes ?',
      a: 'Les itinéraires présentés sont des propositions privées et personnalisables. Les dates se choisissent avec vous, selon les disponibilités.'
    },
    {
      q: 'Puis-je voyager avec des enfants ?',
      a: 'Oui. Nous adaptons les trajets, les visites et les pauses à l’âge des enfants et à vos habitudes.'
    },
    {
      q: 'Faut-il un guide francophone partout ?',
      a: 'Nous pouvons prévoir un accompagnement francophone selon les étapes et la formule retenue. Le devis précisera la langue et les journées concernées.'
    },
    {
      q: 'Qu’est-ce qui est inclus ?',
      a: 'Votre devis détaille les hébergements, les transports, les repas, les visites et les prestations incluses. Les exclusions sont précisées avant confirmation.'
    },
    {
      q: 'Les vols internationaux sont-ils compris ?',
      a: 'Ils ne sont inclus que si votre devis le prévoit explicitement. Partagez vos horaires avant de réserver afin d’ajuster le programme.'
    },
    {
      q: 'Puis-je choisir les hôtels ?',
      a: 'Nous proposons des adresses selon vos goûts et votre budget. La catégorie, le type de chambre et les disponibilités sont confirmés dans la proposition.'
    },
    {
      q: 'Comment obtenir un visa ?',
      a: 'Vérifiez votre éligibilité et les règles sur le site officiel indianvisaonline.gov.in. Les conditions dépendent de la nationalité et du type de visa.'
    },
    {
      q: 'Peut-on modifier le programme ?',
      a: 'Nous étudions les changements avec vous. Leur faisabilité et leur coût éventuel dépendent des prestations déjà réservées.'
    },
    {
      q: 'Comment vous contacter pendant le séjour ?',
      a: 'Les coordonnées d’assistance et les informations pratiques vous sont transmises avant le départ.'
    },
    {
      q: 'Les animaux seront-ils visibles en safari ?',
      a: 'Aucune observation n’est garantie. Les créneaux, les zones et les conditions de visite seront précisés selon les disponibilités.'
    },
    {
      q: 'Quel budget prévoir ?',
      a: 'Il dépend des dates, du nombre de voyageurs, des hébergements et des prestations. Nous préparons un devis adapté à votre projet.'
    }
  ];
  const questions = Array.isArray(questionsData) && questionsData.length > 0 ? questionsData : defaultQuestions;

  // 3. CTA DEFAULT DATA
  const defaultCta = {
    eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
    title: 'Votre histoire reste à écrire.',
    desc: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
    btnText: 'PARLONS DE VOTRE VOYAGE',
    btnUrl: '/creer-mon-voyage',
    image: '',
    imageAlt: ''
  };
  const cta = { ...defaultCta, ...ctaData };

  // 4. SECOND FAQ (Pour affiner votre projet)
  const defaultSecondFaq = {
    eyebrow: 'POUR AFFINER VOTRE PROJET',
    items: [
      {
        q: 'Peut-on adapter un itinéraire proposé ?',
        a: 'Oui. Durée, étapes et expériences sont discutées ensemble. Le programme et les prestations définitives figurent dans votre proposition.'
      },
      {
        q: 'Peut-on voyager avec de jeunes enfants ?',
        a: 'Nous adaptons les étapes à l’âge des enfants, au rythme de la famille et aux besoins que vous nous indiquez. Les activités et configurations de chambres se confirment avant réservation.'
      },
      {
        q: 'Un chauffeur parle-t-il forcément français ?',
        a: 'Non. Chauffeur et guide francophone sont des prestations distinctes. Le devis précise la langue et le rôle de chaque accompagnateur.'
      },
      {
        q: 'Peut-on réserver un voyage sans guide permanent ?',
        a: 'Oui. Nous pouvons associer chauffeur, visites guidées ponctuelles et journées libres selon le parcours.'
      },
      {
        q: 'Les vols internationaux sont-ils inclus ?',
        a: 'Seules les prestations expressément indiquées dans votre devis sont incluses. Nous précisons séparément le statut des vols internationaux et domestiques.'
      },
      {
        q: 'Les entrées des monuments sont-elles comprises ?',
        a: 'Votre devis indique les visites et les entrées incluses. Les dépenses personnelles et les activités facultatives sont également identifiées.'
      },
      {
        q: 'Comment choisir les hébergements ?',
        a: 'Nous discutons du confort, de l’atmosphère et de l’emplacement recherchés. Les établissements et catégories retenus sont présentés avant confirmation.'
      },
      {
        q: 'Peut-on prévoir des nuits supplémentaires ?',
        a: 'Oui, avant ou après le circuit, sous réserve de disponibilité. Nous ajustons les transferts et les prestations concernées.'
      },
      {
        q: 'Le Taj Mahal peut-il être visité tous les jours ?',
        a: 'Il est fermé aux visites touristiques le vendredi. Nous organisons l’étape à Agra en tenant compte de cette fermeture et des autres conditions d’accès.'
      },
      {
        q: 'Peut-on garantir de voir un tigre ?',
        a: 'Non. Les animaux sont sauvages et leur présence ne peut être garantie. Les safaris dépendent aussi des disponibilités et des règles du parc.'
      },
      {
        q: 'Comment intégrer une fête au voyage ?',
        a: 'Dites-nous la célébration qui vous attire. Nous vérifions les dates de l’année, les possibilités de visite et les hébergements, puis construisons un parcours autour.'
      },
      {
        q: 'Les dates des festivals sont-elles les mêmes chaque année ?',
        a: 'De nombreuses fêtes suivent des calendriers lunaires et changent de date. Les périodes présentées sont des repères ; les dates sont vérifiées avant réservation.'
      },
      {
        q: 'Peut-on voyager au Ladakh avec le même rythme qu’au Rajasthan ?',
        a: 'L’altitude demande une préparation différente et des temps d’acclimatation. Nous adaptons le parcours ; consultez un professionnel de santé pour les questions liées à votre situation.'
      },
      {
        q: 'Peut-on combiner le Nord et le Sud ?',
        a: 'Oui, si la durée et les liaisons permettent un rythme agréable. Nous discutons des vols intérieurs et du nombre d’étapes avant de proposer le programme.'
      },
      {
        q: 'Peut-on prévoir un séjour de yoga pour débutants ?',
        a: 'Nous recherchons une formule et des enseignants adaptés au niveau indiqué. Programme, langue des cours et prestations sont confirmés avant réservation.'
      },
      {
        q: 'Un séjour ayurvédique remplace-t-il un suivi médical ?',
        a: 'Non. Les questions de santé relèvent de professionnels qualifiés. Nous ne promettons pas de résultat médical et précisons la nature du séjour proposé.'
      },
      {
        q: 'Peut-on signaler une allergie alimentaire ?',
        a: 'Oui, dès le premier échange. Nous vérifions les possibilités avec les prestataires ; faites également le point avec un professionnel de santé pour votre préparation.'
      },
      {
        q: 'Est-il possible de faire un voyage principalement végétarien ?',
        a: 'Indiquez-nous vos préférences. Nous les transmettons aux prestataires et discutons des repas prévus au programme.'
      },
      {
        q: 'Comment connaître les temps de route ?',
        a: 'Nous vous expliquons les principales liaisons du parcours. Les durées restent indicatives et peuvent varier avec le trafic, les pauses et les conditions locales.'
      },
      {
        q: 'Comment envoyer ma demande ?',
        a: 'Le formulaire prépare un e-mail dans votre messagerie. Vous le relisez et l’envoyez vous-même. Une option permet aussi de copier le message si votre messagerie ne s’ouvre pas.'
      }
    ]
  };
  const secondFaq = {
    eyebrow: secondFaqData?.eyebrow || defaultSecondFaq.eyebrow,
    items: Array.isArray(secondFaqData?.items) && secondFaqData.items.length > 0 ? secondFaqData.items : defaultSecondFaq.items
  };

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

  // Styles from Theme
  const heroSecStyle = heroTheme?.section || {};
  const heroImageStyle = heroTheme?.image || {};
  const heroEyebrowStyle = heroTheme?.eyebrow || {};
  const heroTitleStyle = heroTheme?.title || {};
  const heroDescStyle = heroTheme?.desc || {};

  const qSecStyle = questionsTheme?.section || {};
  const qSummaryStyle = questionsTheme?.summary || {};
  const qAnswerStyle = questionsTheme?.answer || {};

  const ctaSecStyle = ctaTheme?.section || {};
  const ctaEyebrowStyle = ctaTheme?.eyebrow || {};
  const ctaTitleStyle = ctaTheme?.title || {};
  const ctaDescStyle = ctaTheme?.desc || {};
  const ctaBtnStyle = ctaTheme?.button || {};

  const secondSecStyle = secondFaqTheme?.section || {};
  const secondEyebrowStyle = secondFaqTheme?.eyebrow || {};
  const secondSummaryStyle = secondFaqTheme?.summary || {};
  const secondAnswerStyle = secondFaqTheme?.answer || {};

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

  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>
      <main id="main-content">
        {/* 1. HERO SECTION */}
        <section
          className="page-hero signature-hero"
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
            src={hero.image || '/kerala-opt-1600.webp'}
            alt={hero.imageAlt || 'Hero FAQ'}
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
              <span>{hero.breadcrumbText || 'Questions fréquentes'}</span>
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
                  Partir avec<br />
                  <em>les idées claires.</em>
                </>
              )}
            </h1>

            <p style={{ color: '#fff8e9', fontSize: '18px', lineHeight: 1.8, maxWidth: '670px', margin: 0, ...heroDescStyle }}>
              {hero.desc}
            </p>
          </div>

          {hero.caption && (
            <figcaption className="page-hero-caption">
              {hero.caption}
            </figcaption>
          )}
        </section>

        {/* 2. PRINCIPAL FAQ (12 Questions) */}
        <section className="section" style={qSecStyle}>
          <div className="page-faq">
            {questions.map((item, idx) => (
              <details key={idx}>
                <summary style={qSummaryStyle}>
                  {item.q}
                  <span>+</span>
                </summary>
                <p style={qAnswerStyle}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 3. CTA SECTION */}
        <section className="page-cta section" style={ctaSecStyle}>
          {cta.image && (
            <div style={{ marginBottom: '24px', borderRadius: '8px', overflow: 'hidden', maxHeight: '350px' }}>
              <img
                src={cta.image}
                alt={cta.imageAlt || cta.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          )}
          <p className="eyebrow" style={ctaEyebrowStyle}>
            {cta.eyebrow}
          </p>
          <h2 style={ctaTitleStyle}>
            {cta.title}
          </h2>
          <p style={ctaDescStyle}>
            {cta.desc}
          </p>
          {cta.btnText && (
            <a className="button gold" href={cta.btnUrl || '/creer-mon-voyage'} style={ctaBtnStyle}>
              {cta.btnText}
            </a>
          )}
        </section>

        {/* 4. SECOND FAQ (Pour affiner votre projet) */}
        <section className="section page-faq" style={secondSecStyle}>
          {secondFaq.eyebrow && (
            <p className="eyebrow" style={secondEyebrowStyle}>
              {secondFaq.eyebrow}
            </p>
          )}
          {secondFaq.items.map((item, idx) => (
            <details key={idx}>
              <summary style={secondSummaryStyle}>
                {item.q}
                <span aria-hidden="true">+</span>
              </summary>
              <p style={secondAnswerStyle}>{item.a}</p>
            </details>
          ))}
        </section>

        {/* 5. WHY INDEORA SECTION */}
        <section className="why-indeora section" aria-label="Pourquoi voyager avec Indeora" style={whySecStyle}>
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
