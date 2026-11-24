import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import SaveursIndeModel from '../../backend/models/SaveursInde.js';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const metadata = pageMetadata('saveurs-inde');

export default async function Page() {
  let data = null;
  try {
    data = await SaveursIndeModel.getAll();
  } catch (err) {
    console.error('Error fetching saveurs-inde data:', err);
  }

  const hero = data?.hero || {
    eyebrow: "EXPÉRIENCES EN INDE",
    title: "Se laisser guider par les saveurs.",
    desc: "Un marché, une recette et le temps de parler de ce qui se partage à table. La cuisine devient une porte d’entrée dans une région.",
    image: "/artisan-reference-opt-946.webp",
    imageAlt: "Se laisser guider par les saveurs."
  };

  const postage = data?.postage || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const story = data?.story || {
    eyebrow: "L’EXPÉRIENCE SE PRÉPARE",
    title: "Un pays se raconte ",
    titleItalic: "aussi à table.",
    image: "/artisan-reference-opt-946.webp",
    imageAlt: "Découverte en Inde",
    articles: [
      {
        number: "01",
        title: "Commencer par un marché.",
        desc: "Les ingrédients, les étals et les habitudes donnent du contexte à une cuisine. Une visite se prépare avec un interlocuteur qui connaît le lieu et les horaires adaptés."
      },
      {
        number: "02",
        title: "Partager une recette.",
        desc: "Un cours de cuisine ou un repas peut prolonger la découverte. Les échanges, la participation et le menu sont discutés avec le prestataire."
      },
      {
        number: "03",
        title: "Votre manière de manger.",
        desc: "Nous tenons compte de vos préférences et transmettons les restrictions indiquées. Les possibilités dépendent des établissements et doivent être confirmées, particulièrement en cas d’allergie."
      }
    ]
  };

  const cta = data?.cta || {
    eyebrow: "VOTRE FAÇON DE VIVRE L’INDE",
    title: "Une expérience. ",
    titleItalic: "Votre voyage.",
    desc: "Nous intégrons ces découvertes à un parcours réaliste, avec les disponibilités et les prestations confirmées avant réservation.",
    btnText: "Imaginer cette expérience",
    btnLink: "/creer-mon-voyage?envie=saveurs-inde"
  };

  const why = data?.why || {
    eyebrow: "L’ATTENTION INDEORA",
    title: "Pourquoi voyager ",
    titleItalic: "avec Indeora ?",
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

  return (
    <SitePage pageKey="saveurs-inde">
      <a className="skip-link" href="#main-content">
        {"Aller au contenu"}
      </a>

      <main id="main-content">
        {/* 1. HERO SECTION */}
        <section className="page-hero">
          <img
            src={hero.image || "/artisan-reference-opt-946.webp"}
            alt={hero.imageAlt || hero.title}
            width="946"
            height="570"
            decoding="async"
            fetchPriority="high"
            sizes="100vw"
          />

          <div>
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p>{hero.desc}</p>
          </div>
        </section>

        {/* 2. POSTAGE STRIP */}
        <section className="postage-strip" aria-label="Notre signature">
          <div className="postage-copy">
            <p className="eyebrow">{postage.eyebrow}</p>
            <h2>{postage.title}</h2>
            <p>{postage.desc}</p>
          </div>

          <div
            className="postage-seal original-indeora-stamp"
            aria-hidden="true"
          ></div>
        </section>

        {/* 3. EXPERIENCE STORY */}
        <section className="experience-story" id="lecture-1">
          <div>
            <p className="eyebrow">{story.eyebrow}</p>
            <h2>
              {story.title}
              {story.titleItalic && <em>{story.titleItalic}</em>}
            </h2>

            <img
              src={story.image || "/artisan-reference-opt-946.webp"}
              alt={story.imageAlt || "Découverte en Inde"}
              loading="lazy"
              width="946"
              height="570"
              decoding="async"
              sizes="(max-width: 700px) calc(100vw - 44px), 50vw"
            />
          </div>

          <div>
            {story.articles &&
              story.articles.map((art, idx) => (
                <article key={idx}>
                  <span>{art.number || `0${idx + 1}`}</span>
                  <h3>{art.title}</h3>
                  <p>{art.desc}</p>
                </article>
              ))}
          </div>
        </section>

        {/* 4. SIGNATURE CTA */}
        <section className="signature-cta">
          <div>
            <p className="eyebrow">{cta.eyebrow}</p>
            <h2>
              {cta.title}
              {cta.titleItalic && <em>{cta.titleItalic}</em>}
            </h2>
          </div>

          <div>
            <p>{cta.desc}</p>
            <a className="button gold" href={cta.btnLink || "/creer-mon-voyage?envie=saveurs-inde"}>
              {cta.btnText}
            </a>
          </div>
        </section>

        {/* 5. WHY INDEORA */}
        <section className="why-indeora section" aria-label="Pourquoi voyager avec Indeora">
          <div className="why-heading">
            <div>
              <p className="eyebrow">{why.eyebrow}</p>
              <h2>
                {why.title}
                {why.titleItalic && <em>{why.titleItalic}</em>}
              </h2>
            </div>

            <a className="text-link" href={why.linkUrl || "/a-propos"}>
              {why.linkText}
            </a>
          </div>

          <div className="why-grid">
            {why.cards &&
              why.cards.map((c, idx) => (
                <article key={idx}>
                  <span
                    className={`why-illustration why-illustration-${idx + 1}`}
                    aria-hidden="true"
                  ></span>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </article>
              ))}
          </div>
        </section>
      </main>
    </SitePage>
  );
}
