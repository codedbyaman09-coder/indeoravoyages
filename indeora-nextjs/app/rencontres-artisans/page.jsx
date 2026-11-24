import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import RencontresArtisansModel from '../../backend/models/RencontresArtisans.js';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const metadata = pageMetadata('rencontres-artisans');

export default async function Page() {
  let data = null;
  try {
    data = await RencontresArtisansModel.getAll();
  } catch (err) {
    console.error('Error fetching rencontres-artisans data:', err);
  }

  const hero = data?.hero || {
    eyebrow: "EXPÉRIENCES EN INDE",
    title: "L’Inde, de main en main.",
    desc: "Un tissu imprimé au tampon, une pièce façonnée, un savoir-faire transmis : découvrir l’Inde en regardant ceux qui la créent.",
    image: "/artisan-reference-opt-946.webp",
    imageAlt: "L’Inde, de main en main."
  };

  const postage = data?.postage || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const story = data?.story || {
    eyebrow: "L’EXPÉRIENCE SE PRÉPARE",
    title: "La matière. ",
    titleItalic: "Le geste. La rencontre.",
    image: "/artisan-reference-opt-946.webp",
    imageAlt: "Découverte en Inde",
    articles: [
      {
        number: "01",
        title: "Voir le travail se faire.",
        desc: "Le temps d’observer un artisan apporte un autre regard sur un objet. Nous cherchons des visites où les gestes, les outils et la transmission peuvent être expliqués."
      },
      {
        number: "02",
        title: "De l’atelier à la région.",
        desc: "Une rencontre textile peut trouver sa place au Rajasthan, d’autres savoir-faire au fil des étapes du Sud. Le programme dépend du parcours et des ateliers disponibles."
      },
      {
        number: "03",
        title: "Participer lorsque cela est possible.",
        desc: "Démonstration et atelier participatif ne sont pas la même prestation. Nous précisons la durée, la langue et le niveau de participation avant de confirmer l’expérience."
      }
    ]
  };

  const cta = data?.cta || {
    eyebrow: "VOTRE FAÇON DE VIVRE L’INDE",
    title: "Une expérience. ",
    titleItalic: "Votre voyage.",
    desc: "Nous intégrons ces découvertes à un parcours réaliste, avec les disponibilités et les prestations confirmées avant réservation.",
    btnText: "Imaginer cette expérience",
    btnLink: "/creer-mon-voyage?envie=rencontres-artisans"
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
    <SitePage pageKey="rencontres-artisans">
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
            <a className="button gold" href={cta.btnLink || "/creer-mon-voyage?envie=rencontres-artisans"}>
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
