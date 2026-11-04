'use client';

export default function Page({
  heroData,
  heroTheme,
  contactsData,
  contactsTheme,
  enquiryData,
  enquiryTheme,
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

  // Section 1: Hero
  const hero = {
    breadcrumbHome: "Accueil",
    breadcrumbDestinations: "",
    breadcrumbText: "Créer mon voyage",
    image: "/kerala-opt-1600.webp",
    imageAlt: "Palmiers et canaux des backwaters du Kerala",
    eyebrow: "VOTRE VOYAGE COMMENCE PAR UN ÉCHANGE",
    title: "Et si l’Inde devenait\nvotre histoire ?",
    desc: "Une idée précise ou une simple envie d’Inde : parlons de ce qui vous appelle. Notre équipe vous accompagne en français, depuis la France et depuis l’Inde.",
    caption: "LE DÉBUT D’UNE HISTOIRE",
    ...heroData
  };

  // Section 2: Contacts
  const contacts = {
    india_initial: "VS",
    india_image: "",
    india_eyebrow: "EN INDE · BIKANER, RAJASTHAN",
    india_name: "Vishnu Swami",
    india_desc: "Votre parcours, les rencontres et le regard du terrain.",
    india_phone: "+91 93514 21959",
    india_phoneLink: "https://wa.me/919351421959",
    india_email: "bonjour@indeoravoyages.com",
    india_linkText: "Écrire sur WhatsApp →",
    india_linkUrl: "https://wa.me/919351421959",
    france_initial: "X",
    france_image: "",
    france_eyebrow: "EN FRANCE · RELATION VOYAGEURS",
    france_name: "Xavier",
    france_desc: "Un échange en français pour préparer votre voyage.",
    france_phone: "+33 7 54 37 66 40",
    france_phoneLink: "https://wa.me/33754376640",
    france_email: "xavier@indeoravoyages.com",
    france_linkText: "",
    france_linkUrl: "",
    ...contactsData
  };

  // Section 3: Enquiry
  const enquiry = {
    asideTitle: "Parlons de votre projet de voyage.",
    asideDesc1: "Vous n’avez pas besoin d’avoir tout décidé. Une période, quelques lieux ou une façon de voyager suffisent pour commencer.",
    asideDesc2: "Vishnu et l’équipe Indeora vous accompagnent en français pour construire la suite.",
    asideLinkText: "ÉCRIRE DIRECTEMENT",
    asideLinkUrl: "mailto:bonjour@indeoravoyages.com",
    eyebrow: "VOTRE PROJET, EN QUELQUES MOTS",
    title: "Dessinons le début.",
    desc: "Ce formulaire prépare un e-mail pour l’interlocuteur choisi. Vous le relisez dans votre messagerie avant de l’envoyer.",
    nameLabel: "Votre nom",
    emailLabel: "Votre adresse e-mail",
    phoneLabel: "Votre téléphone",
    phonePlaceholder: "Facultatif · avec indicatif du pays",
    contactLabel: "Votre interlocuteur",
    contactOptions: "Vishnu · Inde\nXavier · France\nJe souhaite vos conseils",
    destinationLabel: "La région qui vous attire",
    destinationOptions: "Je souhaite vos conseils\nRajasthan / Inde du Nord\nTamil Nadu / Kerala / Inde du Sud\nHimalaya & Ladakh\nGange & spiritualité\nYoga & Ayurveda",
    travelersLabel: "Nombre de voyageurs",
    travelersDefault: "2",
    datesLabel: "Dates ou période envisagées",
    datesPlaceholder: "Par exemple : février, deux semaines",
    budgetLabel: "Budget indicatif par personne",
    budgetPlaceholder: "Facultatif · hors vols internationaux",
    wishesLabel: "Vos envies",
    wishesPlaceholder: "Ce que vous aimez, les lieux dont vous rêvez, votre rythme…",
    buttonText: "PRÉPARER MON MESSAGE",
    note: "Le message s’ouvrira dans votre messagerie. Il sera envoyé uniquement lorsque vous choisirez de l’envoyer.",
    indiaRecipient: "bonjour@indeoravoyages.com",
    franceRecipient: "xavier@indeoravoyages.com",
    step1Title: "Vous partagez vos envies.",
    step1Desc: "Dates, lieux, rythme, budget : quelques repères suffisent pour commencer.",
    step2Title: "Nous imaginons le parcours.",
    step2Desc: "Un itinéraire cohérent, discuté avec vous et ajusté à vos préférences.",
    step3Title: "Nous précisons les détails.",
    step3Desc: "Hébergements, accompagnement et prestations figurent dans votre proposition.",
    ...enquiryData
  };

  // Section 4: Why
  const why = {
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
    box4_desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
    ...whyData
  };

  const contactOpts = typeof enquiry.contactOptions === 'string'
    ? enquiry.contactOptions.split('\n').filter(Boolean)
    : ["Vishnu · Inde", "Xavier · France", "Je souhaite vos conseils"];

  const destinationOpts = typeof enquiry.destinationOptions === 'string'
    ? enquiry.destinationOptions.split('\n').filter(Boolean)
    : [
        "Je souhaite vos conseils",
        "Rajasthan / Inde du Nord",
        "Tamil Nadu / Kerala / Inde du Sud",
        "Himalaya & Ladakh",
        "Gange & spiritualité",
        "Yoga & Ayurveda"
      ];

  const renderTitle = (text) => {
    if (!text) return null;
    const parts = text.split('\n');
    return parts.map((part, idx) => (
      <span key={idx}>
        {idx > 0 && <br />}
        {part.includes('<em>') ? (
          <span dangerouslySetInnerHTML={{ __html: part }} />
        ) : (
          idx === 1 ? (
            <em style={{ color: 'inherit', ...getStyleObj(heroTheme?.titleEm) }}>{part}</em>
          ) : (
            part
          )
        )}
      </span>
    ));
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>

      <main id="main-content">
        {/* 1. Hero Section */}
        <section className="page-hero" style={getStyleObj(heroTheme?.section)}>
          <nav className="hero-breadcrumbs" aria-label="Fil d’Ariane" style={getStyleObj(heroTheme?.breadcrumbs)}>
            <a href="/" style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : getStyleObj(heroTheme?.breadcrumbLink)}>{hero.breadcrumbHome || 'Accueil'}</a>
            {hero.breadcrumbDestinations && (
              <>
                <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>/</span>
                <a href="/inspirations" style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : getStyleObj(heroTheme?.breadcrumbLink)}>{hero.breadcrumbDestinations}</a>
              </>
            )}
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>/</span>
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : getStyleObj(heroTheme?.breadcrumbCurrent)}>{hero.breadcrumbText || 'Créer mon voyage'}</span>
          </nav>

          <img
            src={hero.image || '/kerala-opt-1600.webp'}
            alt={hero.imageAlt || 'Palmiers et canaux des backwaters du Kerala'}
            width="4032"
            height="2688"
            decoding="async"
            fetchPriority="high"
            srcSet={`${hero.image || '/kerala-opt-1600.webp'} 1600w`}
            sizes="100vw"
            style={getStyleObj(heroTheme?.image)}
          />

          <div className="hero-page-copy" style={getStyleObj(heroTheme?.content)}>
            <p className="eyebrow" style={getStyleObj(heroTheme?.eyebrow)}>
              {hero.eyebrow}
            </p>

            <h1 style={getStyleObj(heroTheme?.title)}>
              {renderTitle(hero.title)}
            </h1>

            <p style={getStyleObj(heroTheme?.desc)}>
              {hero.desc}
            </p>
          </div>

          <figcaption className="page-hero-caption" style={getStyleObj(heroTheme?.caption)}>
            {hero.caption || 'LE DÉBUT D’UNE HISTOIRE'}
          </figcaption>
        </section>

        {/* 2. Direct Contacts */}
        <section
          className="direct-contacts section"
          aria-label="Vos interlocuteurs"
          id="lecture-1"
          style={getStyleObj(contactsTheme?.section)}
        >
          <article style={getStyleObj(contactsTheme?.article)}>
            <div className="contact-initial" aria-hidden="true" style={{ overflow: 'hidden', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...getStyleObj(contactsTheme?.initial) }}>
              {contacts.india_image ? (
                <img
                  src={contacts.india_image}
                  alt={contacts.india_name || 'Vishnu Swami'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                contacts.india_initial || 'VS'
              )}
            </div>

            <div>
              <p className="eyebrow" style={getStyleObj(contactsTheme?.eyebrow)}>
                {contacts.india_eyebrow}
              </p>

              <h2 style={getStyleObj(contactsTheme?.title)}>{contacts.india_name}</h2>

              <p style={getStyleObj(contactsTheme?.desc)}>
                {contacts.india_desc}
              </p>

              <a
                className="contact-number"
                href={contacts.india_phoneLink || `https://wa.me/${contacts.india_phone?.replace(/[^0-9]/g, '')}`}
                style={getStyleObj(contactsTheme?.phone)}
              >
                {contacts.india_phone}
              </a>

              <a href={`mailto:${contacts.india_email}`} style={getStyleObj(contactsTheme?.email)}>
                {contacts.india_email}
              </a>

              {contacts.india_linkText && (
                <a
                  className="text-link"
                  href={contacts.india_linkUrl || contacts.india_phoneLink || '#'}
                  target="_blank"
                  rel="noopener"
                  style={getStyleObj(contactsTheme?.link)}
                >
                  {contacts.india_linkText}
                </a>
              )}
            </div>
          </article>

          <article style={getStyleObj(contactsTheme?.article)}>
            <div className="contact-initial" aria-hidden="true" style={{ overflow: 'hidden', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...getStyleObj(contactsTheme?.initial) }}>
              {contacts.france_image ? (
                <img
                  src={contacts.france_image}
                  alt={contacts.france_name || 'Xavier'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                contacts.france_initial || 'X'
              )}
            </div>

            <div>
              <p className="eyebrow" style={getStyleObj(contactsTheme?.eyebrow)}>
                {contacts.france_eyebrow}
              </p>

              <h2 style={getStyleObj(contactsTheme?.title)}>{contacts.france_name}</h2>

              <p style={getStyleObj(contactsTheme?.desc)}>
                {contacts.france_desc}
              </p>

              <a
                className="contact-number"
                href={contacts.france_phoneLink || `https://wa.me/${contacts.france_phone?.replace(/[^0-9]/g, '')}`}
                style={getStyleObj(contactsTheme?.phone)}
              >
                {contacts.france_phone}
              </a>

              <a href={`mailto:${contacts.france_email}`} style={getStyleObj(contactsTheme?.email)}>
                {contacts.france_email}
              </a>

              {contacts.france_linkText && (
                <a
                  className="text-link"
                  href={contacts.france_linkUrl || contacts.france_phoneLink || '#'}
                  target="_blank"
                  rel="noopener"
                  style={getStyleObj(contactsTheme?.link)}
                >
                  {contacts.france_linkText}
                </a>
              )}
            </div>
          </article>
        </section>

        {/* 3. Enquiry Layout */}
        <section className="enquiry-layout section" id="lecture-2" style={getStyleObj(enquiryTheme?.section)}>
          <aside style={getStyleObj(enquiryTheme?.aside)}>
            <h2 style={getStyleObj(enquiryTheme?.title)}>{enquiry.asideTitle}</h2>

            <p style={getStyleObj(enquiryTheme?.desc)}>
              {enquiry.asideDesc1}
            </p>

            <p style={getStyleObj(enquiryTheme?.desc)}>
              {enquiry.asideDesc2}
            </p>

            <a
              className="text-link"
              href={enquiry.asideLinkUrl || 'mailto:bonjour@indeoravoyages.com'}
            >
              {enquiry.asideLinkText || 'ÉCRIRE DIRECTEMENT'}
            </a>

            <ol className="contact-steps" style={getStyleObj(enquiryTheme?.steps)}>
              <li>
                <span>01</span>
                <div>
                  <h3>{enquiry.step1Title}</h3>
                  <p>{enquiry.step1Desc}</p>
                </div>
              </li>

              <li>
                <span>02</span>
                <div>
                  <h3>{enquiry.step2Title}</h3>
                  <p>{enquiry.step2Desc}</p>
                </div>
              </li>

              <li>
                <span>03</span>
                <div>
                  <h3>{enquiry.step3Title}</h3>
                  <p>{enquiry.step3Desc}</p>
                </div>
              </li>
            </ol>
          </aside>

          <form id="enquiry-form" style={getStyleObj(enquiryTheme?.form)}>
            <div className="form-heading">
              <p className="eyebrow">
                {enquiry.eyebrow}
              </p>

              <h2 style={getStyleObj(enquiryTheme?.formTitle)}>{enquiry.title}</h2>

              <p>
                {enquiry.desc}
              </p>
            </div>

            <div className="form-row">
              <label style={getStyleObj(enquiryTheme?.label)}>
                {enquiry.nameLabel || 'Votre nom'}
                <input
                  name="name"
                  autoComplete="name"
                  required
                  style={getStyleObj(enquiryTheme?.input)}
                />
              </label>

              <label style={getStyleObj(enquiryTheme?.label)}>
                {enquiry.emailLabel || 'Votre adresse e-mail'}
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  style={getStyleObj(enquiryTheme?.input)}
                />
              </label>
            </div>

            <div className="form-row">
              <label style={getStyleObj(enquiryTheme?.label)}>
                {enquiry.phoneLabel || 'Votre téléphone'}
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder={enquiry.phonePlaceholder || 'Facultatif · avec indicatif du pays'}
                  style={getStyleObj(enquiryTheme?.input)}
                />
              </label>

              <label style={getStyleObj(enquiryTheme?.label)}>
                {enquiry.contactLabel || 'Votre interlocuteur'}
                <select name="contact" defaultValue={contactOpts[0]} style={getStyleObj(enquiryTheme?.select)}>
                  {contactOpts.map((opt, i) => (
                    <option key={i} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="form-row">
              <label style={getStyleObj(enquiryTheme?.label)}>
                {enquiry.destinationLabel || 'La région qui vous attire'}
                <select
                  name="destination"
                  defaultValue={destinationOpts[0]}
                  style={getStyleObj(enquiryTheme?.select)}
                >
                  {destinationOpts.map((opt, i) => (
                    <option key={i} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>

              <label style={getStyleObj(enquiryTheme?.label)}>
                {enquiry.travelersLabel || 'Nombre de voyageurs'}
                <input
                  name="travelers"
                  type="number"
                  min="1"
                  max="100"
                  defaultValue={enquiry.travelersDefault || '2'}
                  required
                  style={getStyleObj(enquiryTheme?.input)}
                />
              </label>
            </div>

            <div className="form-row">
              <label style={getStyleObj(enquiryTheme?.label)}>
                {enquiry.datesLabel || 'Dates ou période envisagées'}
                <input
                  name="dates"
                  placeholder={enquiry.datesPlaceholder || 'Par exemple : février, deux semaines'}
                  style={getStyleObj(enquiryTheme?.input)}
                />
              </label>

              <label style={getStyleObj(enquiryTheme?.label)}>
                {enquiry.budgetLabel || 'Budget indicatif par personne'}
                <input
                  name="budget"
                  placeholder={enquiry.budgetPlaceholder || 'Facultatif · hors vols internationaux'}
                  style={getStyleObj(enquiryTheme?.input)}
                />
              </label>
            </div>

            <label style={getStyleObj(enquiryTheme?.label)}>
              {enquiry.wishesLabel || 'Vos envies'}
              <textarea
                name="wishes"
                rows={6}
                placeholder={enquiry.wishesPlaceholder || 'Ce que vous aimez, les lieux dont vous rêvez, votre rythme…'}
                required
                style={getStyleObj(enquiryTheme?.textarea)}
              />
            </label>

            <button className="button gold" type="submit" style={getStyleObj(enquiryTheme?.button)}>
              {enquiry.buttonText || 'PRÉPARER MON MESSAGE'}
            </button>

            <p className="form-note" style={getStyleObj(enquiryTheme?.note)}>
              {enquiry.note || 'Le message s’ouvrira dans votre messagerie. Il sera envoyé uniquement lorsque vous choisirez de l’envoyer.'}
            </p>

            <div id="email-fallback" hidden>
              <p>
                Votre message est prêt. Vous pouvez aussi le copier et
                l’envoyer à bonjour@indeoravoyages.com.
              </p>

              <textarea
                id="prepared-message"
                rows={8}
                readOnly
                aria-label="Message préparé"
              />

              <button
                className="text-link"
                id="copy-message"
                type="button"
              >
                COPIER LE MESSAGE
              </button>

              <span id="copy-status" role="status" />
            </div>
          </form>
        </section>

        {/* 4. Why Indeora */}
        <section
          className="why-indeora section"
          aria-label="Pourquoi voyager avec Indeora"
          style={getStyleObj(whyTheme?.section)}
        >
          <div className="why-heading" style={getStyleObj(whyTheme?.heading)}>
            <div>
              <p className="eyebrow" style={getStyleObj(whyTheme?.eyebrow)}>{why.eyebrow || 'L’ATTENTION INDEORA'}</p>

              <h2 style={getStyleObj(whyTheme?.title)}>
                {why.title_start || 'Pourquoi voyager '}
                <em style={getStyleObj(whyTheme?.titleEm)}>{why.title_em || 'avec Indeora ?'}</em>
              </h2>
            </div>

            <a className="text-link" href={why.linkUrl || '/a-propos'} style={getStyleObj(whyTheme?.link)}>
              {why.linkText || 'Rencontrer notre équipe →'}
            </a>
          </div>

          <div className="why-grid" style={getStyleObj(whyTheme?.grid)}>
            <article style={getStyleObj(whyTheme?.article)}>
              <span
                className="why-illustration why-illustration-1"
                aria-hidden="true"
                style={getStyleObj(whyTheme?.illustration)}
              />

              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box1_title || 'Experts locaux'}</h3>

              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {why.box1_desc}
              </p>
            </article>

            <article style={getStyleObj(whyTheme?.article)}>
              <span
                className="why-illustration why-illustration-2"
                aria-hidden="true"
                style={getStyleObj(whyTheme?.illustration)}
              />

              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box2_title || 'Voyages sur mesure'}</h3>

              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {why.box2_desc}
              </p>
            </article>

            <article style={getStyleObj(whyTheme?.article)}>
              <span
                className="why-illustration why-illustration-3"
                aria-hidden="true"
                style={getStyleObj(whyTheme?.illustration)}
              />

              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box3_title || 'Guides privés'}</h3>

              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {why.box3_desc}
              </p>
            </article>

            <article style={getStyleObj(whyTheme?.article)}>
              <span
                className="why-illustration why-illustration-4"
                aria-hidden="true"
                style={getStyleObj(whyTheme?.illustration)}
              />

              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box4_title || 'Assistance voyage 24h/24 et 7j/7'}</h3>

              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {why.box4_desc}
              </p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
