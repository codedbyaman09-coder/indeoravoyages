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

// Generated from the approved published page. Edit the React markup here.

export default function PageContent() {

  const [category, setCategory] = useState("all");

  const [position, setPosition] = useState(1);

  const [atEnd, setAtEnd] = useState(false);

  const track = useRef(null);

  const visibleTrips = trips.filter((trip) => category === "all" || trip.category === category);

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

        <section className="page-hero">

          <nav className="hero-breadcrumbs" aria-label="Fil d’Ariane">

            <a href="/">

              Accueil

            </a>

            <span>

              /

            </span>

            <span>

              Nos voyages

            </span>

          </nav>

          <img src="/jaipur-opt-1600.webp" alt="Le Hawa Mahal, façade du palais des Vents à Jaipur" width="4032" height="3024" decoding="async" fetchPriority="high" srcSet="/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w" sizes="100vw" />

          <div className="hero-page-copy">

            <p className="eyebrow">

              LA COLLECTION INDEORA

            </p>

            <h1>

              Des voyages.

              <br />

              <em>

                Votre façon de les vivre.

              </em>

            </h1>

            <p>

              Nos itinéraires sont des points de départ. Nous pouvons ajuster la durée, les étapes, les hébergements et les expériences.

            </p>



          </div>



          <figcaption className="page-hero-caption">

            JAIPUR · RAJASTHAN

          </figcaption>



        </section>

        <section className="section" id="lecture-1">

          <div className="collection-intro" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>

            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '32px', color: '#193e35', marginBottom: '20px', fontWeight: '400' }}>

              {"Tout commence par votre rythme."}

            </h2>

            <div style={{ color: '#555d55', fontSize: '16px', lineHeight: '1.8' }}>

              <p style={{ marginBottom: '15px' }}>

                {"Préférez-vous approfondir une région ou relier plusieurs univers ? Aimez-vous les visites guidées, les journées libres ou un mélange des deux ? Nous cherchons avec vous le bon équilibre."}

              </p>

              <p>

                {"Les durées proposées ne constituent pas des départs fixes. Le programme final et les prestations seront précisés dans votre devis personnalisé."}

              </p>

            </div>

          </div>

        </section>

        <section className="iv-collection" aria-label="La collection Indeora">

          <div className="iv-filter-bar">

            <nav className="iv-filters" aria-label="Filtrer les voyages">

              {categories.map((item) => (

                <button key={item.key} type="button" aria-pressed={category === item.key} onClick={() => selectCategory(item.key)}>

                  {item.label}

                </button>

              ))}

            </nav>

            <p className="iv-filter-caption" role="status">Nos voyages personnalisés pour vous</p>

          </div>

          <div className="iv-gallery">

            <div className="iv-gallery-intro">

              <p className="iv-intro-eyebrow">L’INDE, À VOTRE RYTHME</p>

              <h2>Une collection.<br /><em>Mille façons de<br />voyager.</em></h2>

              <p className="iv-intro-description">Choisissez un itinéraire, puis imaginons ensemble la façon de le vivre.</p>

              <div className="iv-arrows">

                <button type="button" aria-label="Voyages précédents" disabled={position === 1} onClick={() => move(-1)}>←</button>

                <button type="button" aria-label="Voyages suivants" disabled={atEnd || visibleTrips.length < 2} onClick={() => move(1)}>→</button>

              </div>

              <p className="iv-counter" aria-live="polite">{String(position).padStart(2, "0")} / {String(visibleTrips.length).padStart(2, "0")}</p>

            </div>

            <div className="iv-track" ref={track} onScroll={updatePosition} tabIndex={0} aria-label="Voyages à découvrir">

              {visibleTrips.map((trip) => (

                <a className="iv-trip" key={trip.href} href={trip.href}>

                  <img src={trip.image} srcSet={trip.srcSet} sizes="(max-width: 700px) 78vw, 292px" alt={trip.title} width={trip.width} height={trip.height} loading="lazy" decoding="async" />

                  <span className="iv-trip-hover" aria-hidden="true">↗</span>

                  <div className="iv-trip-copy">

                    <p className="iv-trip-eyebrow">{trip.eyebrow}</p>

                    <h3>{trip.title}</h3>

                    <p className="iv-trip-description">{trip.description}</p>

                    <span className="iv-trip-link">{trip.link}</span>

                  </div>

                </a>

              ))}

            </div>

          </div>

          <style>{collectionStyles}</style>

        </section>





        <section className="iv-north" aria-labelledby="iv-north-title">
          <div className="iv-north-heading">
            <h2 id="iv-north-title">Nord &amp; Rajasthan</h2>
            <p>Forteresses, cités royales et villages intemporels, un Rajasthan aux multiples visages.</p>
          </div>
          <div className="iv-north-grid">
            {trips.filter((trip) => trip.category === "north").map((trip) => (
              <a className="iv-north-card" href={trip.href} key={trip.href}>
                <img src={trip.image} srcSet={trip.srcSet} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 45vw, 27vw" alt={trip.title} width={trip.width} height={trip.height} loading="lazy" decoding="async" />
                <div className="iv-north-copy">
                  <p className="iv-north-eyebrow">{trip.eyebrow}</p>
                  <h3>{trip.title}</h3>
                  <p className="iv-north-description">{trip.description}</p>
                  <span className="iv-north-link">{trip.link}</span>
                </div>
              </a>
            ))}
          </div>
          <style>{northStyles}</style>
        </section>

        <section className="iv-south" aria-labelledby="iv-south-title">
          <div className="iv-south-heading">
            <h2 id="iv-south-title">Inde du Sud</h2>
            <p>Temples millénaires, paysages luxuriants et art de vivre, une Inde tout en douceur.</p>
          </div>
          <div className="iv-south-grid">
            {trips.filter((trip) => trip.category === "south").map((trip) => (
              <a className="iv-south-card" href={trip.href} key={trip.href}>
                <img src={trip.image} srcSet={trip.srcSet} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 45vw, 27vw" alt={trip.title} width={trip.width} height={trip.height} loading="lazy" decoding="async" />
                <div className="iv-south-copy">
                  <p className="iv-south-eyebrow">{trip.eyebrow}</p>
                  <h3>{trip.title}</h3>
                  <p className="iv-south-description">{trip.description}</p>
                  <span className="iv-south-link">{trip.link}</span>
                </div>
              </a>
            ))}
          </div>
          <style>{southStyles}</style>
        </section>

        <section className="iv-mountain" aria-labelledby="iv-mountain-title">
          <div className="iv-mountain-heading">
            <h2 id="iv-mountain-title">Himalaya &amp; Ladakh</h2>
            <p>Grands espaces, monastères et lacs d&apos;altitude, une autre idée du temps.</p>
          </div>
          <div className="iv-mountain-grid">
            {trips.filter((trip) => trip.category === "mountain").map((trip) => (
              <a className="iv-mountain-card" href={trip.href} key={trip.href}>
                <img src={trip.image} srcSet={trip.srcSet} sizes="(max-width: 700px) 100vw, 45vw" alt={trip.title} width={trip.width} height={trip.height} loading="lazy" decoding="async" />
                <div className="iv-mountain-copy">
                  <p className="iv-mountain-eyebrow">{trip.eyebrow}</p>
                  <h3>{trip.title}</h3>
                  <p className="iv-mountain-description">{trip.description}</p>
                  <span className="iv-mountain-link">{trip.link}</span>
                </div>
              </a>
            ))}
          </div>
          <style>{mountainStyles}</style>
        </section>

        <section className="iv-culture" aria-labelledby="iv-culture-title">
          <div className="iv-culture-heading">
            <h2 id="iv-culture-title">Gange &amp; cultures</h2>
            <p>Villes sacrées, traditions vivantes et rencontres inspirantes, au fil du fleuve.</p>
          </div>
          <div className="iv-culture-grid">
            {trips.filter((trip) => trip.category === "culture").map((trip) => (
              <a className="iv-culture-card" href={trip.href} key={trip.href}>
                <img src={trip.image} srcSet={trip.srcSet} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 45vw, 27vw" alt={trip.title} width={trip.width} height={trip.height} loading="lazy" decoding="async" />
                <div className="iv-culture-copy">
                  <p className="iv-culture-eyebrow">{trip.eyebrow}</p>
                  <h3>{trip.title}</h3>
                  <p className="iv-culture-description">{trip.description}</p>
                  <span className="iv-culture-link">{trip.link}</span>
                </div>
              </a>
            ))}
          </div>
          <style>{cultureStyles}</style>
        </section>

        <section className="page-cta section">

          <p className="eyebrow">

            IMAGINONS LA SUITE ENSEMBLE

          </p>

          <h2>

            Votre histoire reste à écrire.

          </h2>

          <p>

            Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.

          </p>

          <a className="button gold" href="/creer-mon-voyage">

            PARLONS DE VOTRE VOYAGE

          </a>

        </section>

        <section className="why-indeora section" aria-label="Pourquoi voyager avec Indeora">

          <div className="why-heading">

            <div>

              <p className="eyebrow">

                L’ATTENTION INDEORA

              </p>

              <h2>

                Pourquoi voyager&#x20;

                <em>

                  avec Indeora ?

                </em>

              </h2>

            </div>

            <a className="text-link" href="/a-propos">

              Rencontrer notre équipe →

            </a>

          </div>

          <div className="why-grid">

            <article>

              <span className="why-illustration why-illustration-1" aria-hidden="true">

              </span>

              <h3>

                Experts locaux

              </h3>

              <p>

                Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.

              </p>

            </article>

            <article>

              <span className="why-illustration why-illustration-2" aria-hidden="true">

              </span>

              <h3>

                Voyages sur mesure

              </h3>

              <p>

                Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.

              </p>

            </article>

            <article>

              <span className="why-illustration why-illustration-3" aria-hidden="true">

              </span>

              <h3>

                Guides privés

              </h3>

              <p>

                Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.

              </p>

            </article>

            <article>

              <span className="why-illustration why-illustration-4" aria-hidden="true">

              </span>

              <h3>

                Assistance voyage 24h/24 et 7j/7

              </h3>

              <p>

                Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.

              </p>

            </article>

          </div>

        </section>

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
