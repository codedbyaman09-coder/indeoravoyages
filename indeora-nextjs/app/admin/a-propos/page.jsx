'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Default Data Constants
const DEFAULT_HERO_THEME = {
  section: { backgroundColor: '', margin: '-102px 0 0 0', padding: '0px', border: '', borderRadius: '', width: '100%', height: '620px' },
  image: { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', margin: '0px', padding: '0px' },
  breadcrumbs: { color: '#f5f0e5', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.6', margin: '0px', padding: '0px' },
  content: { backgroundColor: '', margin: '0px', padding: '0px', width: '', maxWidth: '900px' },
  eyebrow: { color: '#ead2a3', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0 0 16px', padding: '0px' },
  title: { color: '#fff8e9', backgroundColor: '', fontSize: '68px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-1px', lineHeight: '1.12', margin: '0 0 24px', padding: '0px' },
  desc: { color: '#f4f1e9', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

function HeroThemeControls({ title, value, onChange }) {
  if (!value) return null;
  const labels = {
    color: 'Text Color', backgroundColor: 'Background Color', fontSize: 'Font Size',
    fontWeight: 'Font Weight', fontFamily: 'Font Family', textAlign: 'Text Align',
    textTransform: 'Text Transform', letterSpacing: 'Letter Spacing', lineHeight: 'Line Height',
    margin: 'Margin', padding: 'Padding', border: 'Border', borderRadius: 'Border Radius',
    width: 'Width', maxWidth: 'Max Width', height: 'Height', gap: 'Gap', objectFit: 'Object Fit', objectPosition: 'Object Position'
  };
  const choices = {
    textAlign: ['left', 'center', 'right', 'justify'],
    textTransform: ['none', 'uppercase', 'lowercase', 'capitalize'],
    objectFit: ['cover', 'contain', 'fill', 'none', 'scale-down']
  };
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-3">
      <h5 className="font-semibold text-xs text-gray-700 uppercase tracking-wide mb-3">{title}</h5>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {Object.keys(value).map((field) => (
          <label key={field} className="block">
            <span className="block text-xs font-medium text-gray-600 mb-1">{labels[field] || field}</span>
            {choices[field] ? (
              <select
                value={value[field] ?? ''}
                onChange={(e) => onChange(field, e.target.value)}
                className="w-full px-2.5 py-1.5 border border-gray-300 rounded bg-white text-xs text-gray-800"
              >
                <option value="">Default</option>
                {choices[field].map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            ) : field.toLowerCase().includes('color') ? (
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={value[field] && value[field].startsWith('#') ? value[field] : '#ffffff'}
                  onChange={(e) => onChange(field, e.target.value)}
                  className="w-8 h-8 rounded border p-0.5 cursor-pointer bg-white"
                />
                <input
                  type="text"
                  value={value[field] ?? ''}
                  onChange={(e) => onChange(field, e.target.value)}
                  placeholder="e.g. #fff8e9"
                  className="flex-1 px-2.5 py-1.5 border border-gray-300 rounded bg-white text-xs text-gray-800"
                />
              </div>
            ) : (
              <input
                type="text"
                value={value[field] ?? ''}
                onChange={(e) => onChange(field, e.target.value)}
                placeholder="e.g. 16px"
                className="w-full px-2.5 py-1.5 border border-gray-300 rounded bg-white text-xs text-gray-800"
              />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

const DEFAULT_HERO = {
  breadcrumbHome: "Accueil",
  breadcrumbDestinations: "Inspirations",
  breadcrumbText: "Votre agence locale en Inde",
  image: "",
  imageAlt: "Votre agence locale en Inde",
  eyebrow: "LA MAISON INDEORA",
  title: "Votre agence locale\nen Inde",
  desc: "Découvrez l’équipe Indeora et notre façon de construire votre voyage en Inde, avec un accompagnement francophone."
};

const DEFAULT_POSTAGE = {
  eyebrow: "VOYAGER AUTREMENT",
  title: "L’Inde commence là où les itinéraires s’arrêtent.",
  desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
};

const DEFAULT_POSTAGE_THEME = {
  section: { backgroundColor: '#f6eedb', margin: '-47px auto 28px', padding: '18px 26px 18px 90px', border: '1px solid #ded1b1', borderRadius: '0px', width: '72.6%', height: '', gap: '25px' },
  copy: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: 'auto', maxWidth: '760px' },
  eyebrow: { color: '#946d3e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2px', lineHeight: '1.6', margin: '0 0 8px', padding: '0px' },
  title: { color: '#244330', backgroundColor: '', fontSize: '25px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.22', margin: '0 0 9px', padding: '0px' },
  desc: { color: '#5a604c', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.55', margin: '0px', padding: '0px' },
  seal: { backgroundColor: '', margin: '0px', padding: '0px', border: '0px', borderRadius: '50%', width: '138px', height: '138px' }
};

const DEFAULT_VIE_LOCALE = {
  mission_eyebrow: "NOTRE MISSION",
  mission_title: "Vous rapprocher de l’Inde.\nVous laisser la liberté\nde la vivre.",
  mission_desc: "Créer des voyages privés qui associent découverte, rencontres et sérénité. Vous accompagner avec attention, tout en laissant une place à votre curiosité et à votre rythme.",
  mission_scroll_text: "FAITES DÉFILER POUR DÉCOUVRIR LA SUITE",

  voyageurs_eyebrow: "POUR NOS VOYAGEURS",
  voyageurs_title: "Partir en confiance.\nVoyager à votre rythme.",
  voyageurs_desc: "Vous offrir une préparation attentive, des interlocuteurs identifiés et une organisation pensée sur place. Vous aider à comprendre votre parcours avant le départ et rester présents pendant votre séjour.",
  voyageurs_link_text: "Parlons de vos envies",
  voyageurs_link_url: "/creer-mon-voyage",
  voyageurs_image: "/artisan-reference-opt-946.webp",
  voyageurs_image_alt: "Artisan imprimeur sur textile en Inde",

  accueillent_eyebrow: "POUR LES PERSONNES QUI VOUS ACCUEILLENT",
  accueillent_title: "Des rencontres\nqui respectent\nceux qui les rendent\npossibles.",
  accueillent_desc: "Travailler avec les partenaires locaux, considérer leurs savoir-faire et préparer des expériences respectueuses des personnes, des traditions et des lieux.",
  accueillent_link_text: "Découvrir notre esprit",
  accueillent_link_url: "/esprit-indeora",
  accueillent_image: "/yoga-original.png",
  accueillent_image_alt: "Des rencontres respectueuses en Inde",

  vishnu_role: "FONDATEUR · GUIDE FRANCOPHONE",
  vishnu_title: "Bonjour,\nje suis Vishnu.",
  vishnu_desc1: "J’ai grandi au Rajasthan et je travaille dans le tourisme depuis 2012. Ma formation en beaux-arts nourrit mon regard sur les paysages, l’architecture et les gestes des artisans.",
  vishnu_desc2: "J’ai également vécu en France et voyagé dans plusieurs pays. Ces expériences m’ont appris à relier deux cultures : comprendre les attentes des voyageurs francophones et leur donner les clés pour découvrir l’Inde.",
  vishnu_desc3: "Chez Indeora, je participe personnellement à la conception des itinéraires. J’aime partager les lieux que vous rêvez de voir, mais aussi ceux qui prennent tout leur sens grâce à une rencontre.",
  vishnu_link_text: "Échanger avec notre équipe",
  vishnu_link_url: "/creer-mon-voyage",
  vishnu_monogram: "VS",
  vishnu_image: "",
  vishnu_image_alt: "Vishnu",

  xavier_role: "FRANCE · RELATION VOYAGEURS",
  xavier_title: "Bonjour,\nje suis Xavier.",
  xavier_desc1: "Depuis la France, Xavier facilite les échanges avec les voyageurs francophones. Il vous accompagne dans vos questions et dans la préparation de votre séjour.",
  xavier_desc2: "Son expérience complète celle de l’équipe en Inde : un dialogue en français, votre interlocuteur et la préparation de votre voyage.",
  xavier_monogram: "X",
  xavier_image: "",
  xavier_image_alt: "Xavier",

  shiv_role: "INDE · SUIVI DES DOSSIERS",
  shiv_title: "Bonjour,\nje suis Shiv Lal.",
  shiv_desc1: "Shiv Lal participe au suivi comptable et aux réservations. Il accompagne la gestion des dossiers et la coordination des prestations retenues.",
  shiv_desc2: "Son travail en coulisses contribue à une préparation suivie et cohérente.",
  shiv_image: "/state-editorial-rajasthan-960.webp",
  shiv_image_alt: "Shiv Lal - Inde suivi des dossiers"
};

const DEFAULT_VIE_LOCALE_THEME = {
  section: { backgroundColor: '#303737', margin: '0px', padding: '0px', width: '100%', height: '100vh', gap: '0px' },
  missionKicker: { color: '#b7ad87', fontSize: '10px', fontWeight: '600', letterSpacing: '0.18em', textTransform: 'uppercase', margin: '0 0 24px' },
  missionTitle: { color: '#ffffff', fontSize: '56px', fontWeight: '400', fontFamily: "'Playfair Display', serif", lineHeight: '1.18', letterSpacing: '-0.025em', margin: '0 0 28px', maxWidth: '820px' },
  missionDesc: { color: '#ffffff', fontSize: '13px', fontWeight: '400', lineHeight: '1.85', margin: '0 auto 45px', maxWidth: '620px' },
  missionScrollNotice: { color: '#c4ae73', fontSize: '9px', fontWeight: '600', letterSpacing: '0.18em', textTransform: 'uppercase' },

  voyageursKicker: { color: '#b7ad87', fontSize: '9px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 20px' },
  voyageursTitle: { color: '#ffffff', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", lineHeight: '1.15', letterSpacing: '-0.025em', margin: '0 0 22px' },
  voyageursDesc: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0 0 24px', maxWidth: '480px' },
  voyageursLink: { color: '#b7ad87', fontSize: '11px', textDecoration: 'underline' },
  voyageursImage: { width: '100%', maxWidth: '560px', height: '360px', objectFit: 'cover', borderRadius: '0px' },

  accueillentKicker: { color: '#b7ad87', fontSize: '9px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 20px' },
  accueillentTitle: { color: '#ffffff', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", lineHeight: '1.15', letterSpacing: '-0.025em', margin: '0 0 22px' },
  accueillentDesc: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0 0 24px', maxWidth: '480px' },
  accueillentLink: { color: '#b7ad87', fontSize: '11px', textDecoration: 'underline' },
  accueillentImage: { width: '100%', maxWidth: '560px', height: '360px', objectFit: 'cover', borderRadius: '0px' },

  content: { color: '#ffffff', maxWidth: '510px' },
  title: { color: '#ffffff', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", lineHeight: '1.1', margin: '0 0 24px' },
  desc1: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0 0 12px' },
  desc2: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0 0 12px' },
  desc3: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0 0 20px' },
  image1: { width: '300px', height: '300px', borderRadius: '50%', objectFit: 'cover' }
};

const DEFAULT_PREPARER = {
  eyebrow: "LA CONFIANCE SE CONSTRUIT",
  title: "Pourquoi nous confier votre voyage ?",
  desc1: "Une équipe sur place, des échanges en français, un parcours qui vous ressemble et des interlocuteurs identifiés.",
  box1_title: "Une équipe sur place.",
  box1_desc: "Nous préparons votre séjour depuis l’Inde, en tenant compte des distances, des saisons et des conditions locales.",
  box2_title: "Des échanges en français.",
  box2_desc: "Vous pouvez exprimer vos attentes, poser vos questions et comprendre les choix proposés dans votre langue.",
  box3_title: "Un parcours qui vous ressemble.",
  box3_desc: "Nous construisons votre itinéraire autour de vos centres d’intérêt, de votre confort et du temps dont vous disposez.",
  box4_title: "Des interlocuteurs identifiés.",
  box4_desc: "Vous savez qui prépare votre voyage et qui contacter. Notre équipe vous accompagne avant le départ et pendant le séjour, avec une assistance disponible 24h/24 et 7j/7."
};

const DEFAULT_PREPARER_THEME = {
  section: { backgroundColor: '#1d2220', margin: '0px', padding: '60px 7%', border: '0px none', borderRadius: '0px', width: '100%' },
  eyebrow: { color: '#b7ad87', fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', textAlign: 'center', margin: '0 0 12px' },
  title: { color: '#ffffff', fontSize: '42px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '1.1', margin: '0 auto 54px' },
  grid: { gap: '0px' },
  article: { backgroundColor: 'transparent', padding: '0 18px', borderLeft: '1px solid #535b56', borderRadius: '0px' },
  icon: { color: '#c9a24d', width: '34px', height: '34px' },
  articleTitle: { color: '#ffffff', fontSize: '21px', fontWeight: '400', fontFamily: "'Playfair Display', serif", margin: '0 0 12px' },
  articleDesc: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0px' }
};

const DEFAULT_CTA = {
  eyebrow: "DONNONS UNE FORME À VOS ENVIES",
  title: "Votre voyage commence par une conversation.",
  desc: "Parlez-nous de vos envies, de vos dates et de votre façon de voyager. Ensemble, donnons une forme à votre prochaine découverte de l’Inde.",
  buttonText: "Parlons de votre projet",
  buttonLink: "/creer-mon-voyage",
  image: "/varanasi-opt-1600.webp"
};

const DEFAULT_CTA_THEME = {
  section: { backgroundColor: 'transparent', margin: '0px', padding: '70px 7% 80px', border: '0px none', borderRadius: '0px', width: '100%' },
  eyebrow: { color: '#ffffff', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px' },
  title: { color: '#ffffff', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '1.2', margin: '0 0 20px' },
  desc: { color: '#ffffff', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', lineHeight: '1.75', margin: '18px 0 25px' },
  button: { color: '#193e35', backgroundColor: '#c5a059', fontSize: '13px', fontWeight: '500', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', lineHeight: '1.6', margin: '0px', padding: '14px 28px', border: '0px none', borderRadius: '0px' }
};

const DEFAULT_WHY = {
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
  box4_title: "Assistance 24/7",
  box4_desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
};

const DEFAULT_WHY_THEME = {
  section: { backgroundColor: 'transparent', margin: '0px', padding: '48px 7%', border: '0px none', borderRadius: '0px', width: '100%' },
  heading: { backgroundColor: 'transparent', margin: '0 0 30px', padding: '0px', width: '100%' },
  eyebrow: { color: '#a8762e', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px' },
  title: { color: '#123f35', fontSize: '43px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.16', margin: '0px' },
  titleEm: { color: '#123f35', fontStyle: 'italic', fontWeight: '400' },
  link: { color: '#99533f', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", letterSpacing: '1.8px', margin: '0px' },
  grid: { backgroundColor: 'transparent', margin: '0px', padding: '0px', gap: '22px' },
  article: { backgroundColor: '#303637', margin: '0px', padding: '28px 24px 32px', border: '1px solid #4a5051', borderRadius: '16px' },
  illustration: { width: '80px', height: '74px', margin: '0 auto 16px' },
  boxTitle: { color: '#ffffff', fontSize: '22px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '1.3', margin: '0 0 12px' },
  boxDesc: { color: '#e2ded6', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', lineHeight: '1.75', margin: '0px' }
};

export default function AdminAProposPage() {
  const [heroData, setHeroData] = useState(DEFAULT_HERO);
  const [heroTheme, setHeroTheme] = useState(DEFAULT_HERO_THEME);
  const [showHeroTheme, setShowHeroTheme] = useState(false);
  const [postageData, setPostageData] = useState(DEFAULT_POSTAGE);
  const [postageTheme, setPostageTheme] = useState(DEFAULT_POSTAGE_THEME);
  const [showPostageTheme, setShowPostageTheme] = useState(false);
  const [vieLocaleData, setVieLocaleData] = useState(DEFAULT_VIE_LOCALE);
  const [vieLocaleTheme, setVieLocaleTheme] = useState(DEFAULT_VIE_LOCALE_THEME);
  const [showVieLocaleTheme, setShowVieLocaleTheme] = useState(false);
  const [preparerData, setPreparerData] = useState(DEFAULT_PREPARER);
  const [preparerTheme, setPreparerTheme] = useState(DEFAULT_PREPARER_THEME);
  const [showPreparerTheme, setShowPreparerTheme] = useState(false);
  const [whyData, setWhyData] = useState(DEFAULT_WHY);
  const [whyTheme, setWhyTheme] = useState(DEFAULT_WHY_THEME);
  const [showWhyTheme, setShowWhyTheme] = useState(false);
  const [ctaData, setCtaData] = useState(DEFAULT_CTA);
  const [ctaTheme, setCtaTheme] = useState(DEFAULT_CTA_THEME);
  const [showCtaTheme, setShowCtaTheme] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resHero, resHeroTheme, resPostage, resPostageTheme, resVie, resVieTheme, resPrep, resPrepTheme, resWhy, resWhyTheme, resCta, resCtaTheme] = await Promise.all([
        fetch('/api/admin/a-propos/hero').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/hero-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/postage').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/postage-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/vie-locale').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/vie-locale-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/preparer').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/preparer-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/why-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/cta').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/cta-theme').then(r => r.json()).catch(() => null),
      ]);

      if (resHero?.success && resHero.data) setHeroData({ ...DEFAULT_HERO, ...resHero.data });
      if (resHeroTheme?.success && resHeroTheme.data) setHeroTheme({ ...DEFAULT_HERO_THEME, ...resHeroTheme.data });
      if (resPostage?.success && resPostage.data) setPostageData({ ...DEFAULT_POSTAGE, ...resPostage.data });
      if (resPostageTheme?.success && resPostageTheme.data) setPostageTheme({ ...DEFAULT_POSTAGE_THEME, ...resPostageTheme.data });
      if (resVie?.success && resVie.data) setVieLocaleData({ ...DEFAULT_VIE_LOCALE, ...resVie.data });
      if (resVieTheme?.success && resVieTheme.data) setVieLocaleTheme({ ...DEFAULT_VIE_LOCALE_THEME, ...resVieTheme.data });
      if (resPrep?.success && resPrep.data) setPreparerData({ ...DEFAULT_PREPARER, ...resPrep.data });
      if (resPrepTheme?.success && resPrepTheme.data) setPreparerTheme({ ...DEFAULT_PREPARER_THEME, ...resPrepTheme.data });
      if (resWhy?.success && resWhy.data) setWhyData({ ...DEFAULT_WHY, ...resWhy.data });
      if (resWhyTheme?.success && resWhyTheme.data) setWhyTheme({ ...DEFAULT_WHY_THEME, ...resWhyTheme.data });
      if (resCta?.success && resCta.data) setCtaData({ ...DEFAULT_CTA, ...resCta.data });
      if (resCtaTheme?.success && resCtaTheme.data) setCtaTheme({ ...DEFAULT_CTA_THEME, ...resCtaTheme.data });
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (msg, type = 'success') => {
    setMessage({ text: msg, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  const saveSection = async (endpoint, payload, sectionName) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/a-propos/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(`${sectionName} enregistré avec succès ! Visible sur /a-propos`, 'success');
      } else {
        showNotification(data.message || 'Erreur lors de la sauvegarde.', 'error');
      }
    } catch (err) {
      console.error('Save error:', err);
      showNotification('Erreur réseau lors de la sauvegarde.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      showNotification('Téléchargement de l’image en cours...', 'info');
      const res = await fetch('/api/admin/upload-image', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      const imageUrl = data.url || data?.data?.url;
      if (res.ok && imageUrl) {
        callback(imageUrl);
        showNotification('Image uploadée avec succès ! N’oubliez pas d’enregistrer la section.', 'success');
      } else {
        showNotification(data.message || 'Erreur lors de l’upload de l’image.', 'error');
      }
    } catch (err) {
      console.error('Upload error:', err);
      showNotification('Erreur réseau lors du téléchargement de l’image.', 'error');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500 font-medium">Chargement des données de la page À Propos...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans w-full">
      {/* Top Header */}
      <div className="w-full mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/admin" className="hover:underline">Dashboard</Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">À Propos</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion de la Page À Propos (MVC)</h1>
          <p className="text-sm text-gray-600">Modifiez le contenu ici : les changements sont automatiquement appliqués sur le frontend.</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/a-propos"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition shadow-sm"
          >
            Voir le site en direct ↗
          </a>
        </div>
      </div>

      {/* Alert Notification */}
      {message.text && (
        <div className={`w-full mb-6 p-4 rounded-lg text-sm font-medium transition ${
          message.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
        }`}>
          {message.text}
        </div>
      )}

      {/* Sections stacked sequentially in page order */}
      <div className="w-full space-y-12">
        {/* SECTION 1: HERO & SIGNATURE */}
        <div className="space-y-8">
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-4">
            <h2 className="text-xl font-bold text-gray-900 mb-2">1. Section Hero</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre (Eyebrow)</label>
                <input
                  type="text"
                  value={heroData.eyebrow || ''}
                  onChange={(e) => setHeroData({ ...heroData, eyebrow: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Titre principal</label>
                <textarea
                  rows="2"
                  value={heroData.title || ''}
                  onChange={(e) => setHeroData({ ...heroData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                ></textarea>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
              <textarea
                rows="2"
                value={heroData.desc || ''}
                onChange={(e) => setHeroData({ ...heroData, desc: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              ></textarea>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Image Hero (URL ou Fichier)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={heroData.image || ''}
                    onChange={(e) => setHeroData({ ...heroData, image: e.target.value })}
                    placeholder="/ladakh-opt-1600.webp"
                    className="flex-1 px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                  <label className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg cursor-pointer text-xs font-semibold flex items-center">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e, (url) => setHeroData({ ...heroData, image: url }))}
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Texte Alternatif de l'image (Alt)</label>
                <input
                  type="text"
                  value={heroData.imageAlt || ''}
                  onChange={(e) => setHeroData({ ...heroData, imageAlt: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Fil d'ariane 1 (Accueil)</label>
                <input
                  type="text"
                  value={heroData.breadcrumbHome || ''}
                  onChange={(e) => setHeroData({ ...heroData, breadcrumbHome: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Fil d'ariane 2 (Destinations)</label>
                <input
                  type="text"
                  value={heroData.breadcrumbDestinations || ''}
                  onChange={(e) => setHeroData({ ...heroData, breadcrumbDestinations: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Fil d'ariane 3 (Texte actuel)</label>
                <input
                  type="text"
                  value={heroData.breadcrumbText || ''}
                  onChange={(e) => setHeroData({ ...heroData, breadcrumbText: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t">
              <button
                type="button"
                onClick={() => saveSection('hero', heroData, 'Contenu Hero')}
                disabled={saving}
                className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition text-sm"
              >
                {saving ? 'Enregistrement...' : 'Enregistrer Hero'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser le contenu du Hero aux valeurs par défaut ?')) {
                    setHeroData(DEFAULT_HERO);
                    saveSection('hero', DEFAULT_HERO, 'Contenu Hero (Reset)');
                  }
                }}
                className="px-6 py-2.5 border rounded-lg text-sm text-gray-700 hover:bg-gray-50"
              >
                Réinitialiser Contenu
              </button>
              <button
                type="button"
                onClick={() => setShowHeroTheme(!showHeroTheme)}
                className="px-4 py-2.5 border border-indigo-200 bg-indigo-50 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-100 transition text-sm ml-auto flex items-center gap-2"
              >
                🎨 {showHeroTheme ? 'Masquer Theme & Styling' : 'Theme & Styling'}
              </button>
            </div>

            {/* THEME & STYLING ACCORDION */}
            {showHeroTheme && (
              <div className="mt-6 pt-6 border-t border-indigo-100 bg-indigo-50/40 p-5 rounded-xl space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Hero · Theme & Styling</h3>
                    <p className="text-xs text-gray-600">Personnalisez les couleurs, polices, tailles et espacements du Hero en temps réel.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => saveSection('hero-theme', heroTheme, 'Theme Hero')}
                      disabled={saving}
                      className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-xs shadow-sm"
                    >
                      Enregistrer Theme
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Réinitialiser le style du Hero aux valeurs par défaut ?')) {
                          setHeroTheme(DEFAULT_HERO_THEME);
                          saveSection('hero-theme', DEFAULT_HERO_THEME, 'Theme Hero (Reset)');
                        }
                      }}
                      className="px-4 py-2 border border-gray-300 bg-white rounded-lg text-xs text-gray-700 hover:bg-gray-50"
                    >
                      Reset Theme
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <HeroThemeControls
                    title="Section Conteneur (Background, Hauteur, Marges)"
                    value={heroTheme.section || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      section: { ...heroTheme.section, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Image Hero (Object Fit, Position)"
                    value={heroTheme.image || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      image: { ...heroTheme.image, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Fil d’ariane / Breadcrumbs (Couleur, Police)"
                    value={heroTheme.breadcrumbs || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      breadcrumbs: { ...heroTheme.breadcrumbs, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Sur-titre / Eyebrow (Couleur, Taille, Espacement)"
                    value={heroTheme.eyebrow || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      eyebrow: { ...heroTheme.eyebrow, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre Principal / H1 (Couleur, Police, Taille, Marges)"
                    value={heroTheme.title || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      title: { ...heroTheme.title, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Description (Couleur, Taille, Interligne)"
                    value={heroTheme.desc || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      desc: { ...heroTheme.desc, [k]: v }
                    })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-indigo-200">
                  <button
                    type="button"
                    onClick={() => saveSection('hero-theme', heroTheme, 'Theme Hero')}
                    disabled={saving}
                    className="px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-sm shadow-sm"
                  >
                    Enregistrer Theme Hero
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* POSTAGE */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-4">
            <h2 className="text-xl font-bold text-gray-900 mb-2">2. Signature Postage</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre</label>
                <input
                  type="text"
                  value={postageData.eyebrow || ''}
                  onChange={(e) => setPostageData({ ...postageData, eyebrow: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Titre</label>
                <input
                  type="text"
                  value={postageData.title || ''}
                  onChange={(e) => setPostageData({ ...postageData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
              <textarea
                rows="2"
                value={postageData.desc || ''}
                onChange={(e) => setPostageData({ ...postageData, desc: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              ></textarea>
            </div>
            <div className="flex gap-4 pt-4 border-t">
              <button
                type="button"
                onClick={() => saveSection('postage', postageData, 'Contenu Postage')}
                disabled={saving}
                className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition text-sm"
              >
                {saving ? 'Enregistrement...' : 'Enregistrer Postage'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser le contenu du Postage aux valeurs par défaut ?')) {
                    setPostageData(DEFAULT_POSTAGE);
                    saveSection('postage', DEFAULT_POSTAGE, 'Contenu Postage (Reset)');
                  }
                }}
                className="px-6 py-2.5 border rounded-lg text-sm text-gray-700 hover:bg-gray-50"
              >
                Réinitialiser Contenu
              </button>
              <button
                type="button"
                onClick={() => setShowPostageTheme(!showPostageTheme)}
                className="px-4 py-2.5 border border-indigo-200 bg-indigo-50 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-100 transition text-sm ml-auto flex items-center gap-2"
              >
                🎨 {showPostageTheme ? 'Masquer Theme & Styling' : 'Theme & Styling'}
              </button>
            </div>

            {/* THEME & STYLING ACCORDION FOR POSTAGE */}
            {showPostageTheme && (
              <div className="mt-6 pt-6 border-t border-indigo-100 bg-indigo-50/40 p-5 rounded-xl space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Postage · Theme & Styling</h3>
                    <p className="text-xs text-gray-600">Personnalisez les couleurs, le bandeau signature, le cadre et les polices en temps réel.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => saveSection('postage-theme', postageTheme, 'Theme Postage')}
                      disabled={saving}
                      className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-xs shadow-sm"
                    >
                      Enregistrer Theme
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Réinitialiser le style du Postage aux valeurs par défaut ?')) {
                          setPostageTheme(DEFAULT_POSTAGE_THEME);
                          saveSection('postage-theme', DEFAULT_POSTAGE_THEME, 'Theme Postage (Reset)');
                        }
                      }}
                      className="px-4 py-2 border border-gray-300 bg-white rounded-lg text-xs text-gray-700 hover:bg-gray-50"
                    >
                      Reset Theme
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <HeroThemeControls
                    title="Bandeau Signature / Section (Background, Marges, Bordure, Padding)"
                    value={postageTheme.section || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      section: { ...postageTheme.section, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Bloc Texte / Copy (Padding, Largeur Max)"
                    value={postageTheme.copy || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      copy: { ...postageTheme.copy, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Sur-titre (Couleur, Taille, Espacement)"
                    value={postageTheme.eyebrow || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      eyebrow: { ...postageTheme.eyebrow, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre Principal (Couleur, Police, Taille, Marges)"
                    value={postageTheme.title || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      title: { ...postageTheme.title, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Description (Couleur, Taille, Interligne)"
                    value={postageTheme.desc || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      desc: { ...postageTheme.desc, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Sceau / Timbre Postal (Taille, Bordure, Background)"
                    value={postageTheme.seal || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      seal: { ...postageTheme.seal, [k]: v }
                    })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-indigo-200">
                  <button
                    type="button"
                    onClick={() => saveSection('postage-theme', postageTheme, 'Theme Postage')}
                    disabled={saving}
                    className="px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-sm shadow-sm"
                  >
                    Enregistrer Theme Postage
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SECTION 2: SEQUENCE 6 ECRANS (Dark Scroll) */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">3. Séquence Déroulante Sombre (6 Panneaux)</h2>
              <p className="text-xs text-gray-500">
                Ces panneaux défilent un par un en plein écran avec fond orbital sombre sur <code>/a-propos</code>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => saveSection('vie-locale', vieLocaleData, 'Séquence 6 Écrans')}
                disabled={saving}
                className="px-4 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-xs shadow flex items-center gap-1.5"
              >
                <span>💾</span>
                <span>{saving ? 'Enregistrement...' : 'Enregistrer la Séquence'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser cette séquence aux valeurs par défaut ?')) {
                    setVieLocaleData(DEFAULT_VIE_LOCALE);
                    saveSection('vie-locale', DEFAULT_VIE_LOCALE, 'Séquence 6 Écrans (Reset)');
                  }
                }}
                disabled={saving}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-xs transition flex items-center gap-1.5"
              >
                <span>↺</span>
                <span>Réinitialiser</span>
              </button>
              <button
                type="button"
                onClick={() => setShowVieLocaleTheme(!showVieLocaleTheme)}
                className="px-3 py-2 border border-purple-300 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
              >
                <span>🎨</span>
                <span>{showVieLocaleTheme ? 'Masquer Thème' : 'Thème & Style'}</span>
              </button>
            </div>
          </div>

            {/* PANEL 0: NOTRE MISSION */}
            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 space-y-4">
              <span className="inline-block px-2.5 py-0.5 bg-gray-200 text-gray-700 text-xs font-semibold rounded">Écran 1 (Centré)</span>
              <h3 className="text-base font-bold text-gray-900">Notre Mission</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre</label>
                  <input
                    type="text"
                    value={vieLocaleData.mission_eyebrow || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, mission_eyebrow: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Message de défilement</label>
                  <input
                    type="text"
                    value={vieLocaleData.mission_scroll_text || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, mission_scroll_text: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Titre principal</label>
                <textarea
                  rows="2"
                  value={vieLocaleData.mission_title || ''}
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, mission_title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                ></textarea>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
                <textarea
                  rows="2"
                  value={vieLocaleData.mission_desc || ''}
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, mission_desc: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                ></textarea>
              </div>
            </div>

            {/* PANEL 1: POUR NOS VOYAGEURS */}
            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 space-y-4">
              <span className="inline-block px-2.5 py-0.5 bg-gray-200 text-gray-700 text-xs font-semibold rounded">Écran 2</span>
              <h3 className="text-base font-bold text-gray-900">Pour nos voyageurs (Photo Artisan à droite)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre</label>
                  <input
                    type="text"
                    value={vieLocaleData.voyageurs_eyebrow || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_eyebrow: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Titre</label>
                  <textarea
                    rows="2"
                    value={vieLocaleData.voyageurs_title || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_title: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
                <textarea
                  rows="2"
                  value={vieLocaleData.voyageurs_desc || ''}
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_desc: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                ></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Lien Texte</label>
                  <input
                    type="text"
                    value={vieLocaleData.voyageurs_link_text || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_link_text: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Lien URL</label>
                  <input
                    type="text"
                    value={vieLocaleData.voyageurs_link_url || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_link_url: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Photo (Upload)</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, voyageurs_image: url }))}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-xs"
                  />
                  {vieLocaleData.voyageurs_image && (
                    <div className="mt-2 flex items-center gap-2">
                      <img src={vieLocaleData.voyageurs_image} alt="Preview" className="h-14 w-20 object-cover rounded border" />
                      <span className="text-xs text-gray-500 truncate">{vieLocaleData.voyageurs_image}</span>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Texte alternatif de l'image (Alt)</label>
                  <input
                    type="text"
                    value={vieLocaleData.voyageurs_image_alt || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_image_alt: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
              </div>
            </div>

            {/* PANEL 2: POUR LES PERSONNES QUI VOUS ACCUEILLENT */}
            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 space-y-4">
              <span className="inline-block px-2.5 py-0.5 bg-gray-200 text-gray-700 text-xs font-semibold rounded">Écran 3</span>
              <h3 className="text-base font-bold text-gray-900">Pour les personnes qui vous accueillent (Photo Yoga à gauche)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre</label>
                  <input
                    type="text"
                    value={vieLocaleData.accueillent_eyebrow || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_eyebrow: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Titre</label>
                  <textarea
                    rows="2"
                    value={vieLocaleData.accueillent_title || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_title: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
                <textarea
                  rows="2"
                  value={vieLocaleData.accueillent_desc || ''}
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_desc: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                ></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Lien Texte</label>
                  <input
                    type="text"
                    value={vieLocaleData.accueillent_link_text || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_link_text: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Lien URL</label>
                  <input
                    type="text"
                    value={vieLocaleData.accueillent_link_url || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_link_url: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Photo Yoga (Upload)</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, accueillent_image: url }))}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-xs"
                  />
                  {vieLocaleData.accueillent_image && (
                    <div className="mt-2 flex items-center gap-2">
                      <img src={vieLocaleData.accueillent_image} alt="Preview" className="h-14 w-20 object-cover rounded border" />
                      <span className="text-xs text-gray-500 truncate">{vieLocaleData.accueillent_image}</span>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Texte alternatif de l'image (Alt)</label>
                  <input
                    type="text"
                    value={vieLocaleData.accueillent_image_alt || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_image_alt: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
              </div>
            </div>

            {/* PANEL 3: VISHNU */}
            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 space-y-4">
              <span className="inline-block px-2.5 py-0.5 bg-gray-200 text-gray-700 text-xs font-semibold rounded">Écran 4</span>
              <h3 className="text-base font-bold text-gray-900">Vishnu (Fondateur & Guide)</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Rôle / Kicker</label>
                  <input
                    type="text"
                    value={vieLocaleData.vishnu_role || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_role: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Titre</label>
                  <input
                    type="text"
                    value={vieLocaleData.vishnu_title || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_title: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Monogramme (Cercle)</label>
                  <input
                    type="text"
                    value={vieLocaleData.vishnu_monogram || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_monogram: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                    placeholder="VS"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-700">Paragraphe 1</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.vishnu_desc1 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_desc1: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Photo Vishnu (Upload ou URL)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={vieLocaleData.vishnu_image || ''}
                        onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_image: e.target.value })}
                        placeholder="URL ou vide pour monogramme"
                        className="flex-1 px-3 py-1.5 border rounded-lg bg-white text-xs"
                      />
                      <label className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg cursor-pointer text-xs font-semibold flex items-center">
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, vishnu_image: url }))}
                        />
                      </label>
                    </div>
                    {vieLocaleData.vishnu_image && (
                      <div className="mt-2 flex items-center gap-2">
                        <img src={vieLocaleData.vishnu_image} alt="Preview Vishnu" className="h-10 w-10 object-cover rounded-full border" />
                        <span className="text-xs text-gray-500 truncate">{vieLocaleData.vishnu_image}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-700">Paragraphe 2</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.vishnu_desc2 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_desc2: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Texte alternatif (Alt Image)</label>
                    <input
                      type="text"
                      value={vieLocaleData.vishnu_image_alt || ''}
                      onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_image_alt: e.target.value })}
                      placeholder="Alt de la photo (ex: Vishnu)"
                      className="w-full px-3 py-1.5 border rounded-lg bg-white text-xs"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-700">Paragraphe 3</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.vishnu_desc3 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_desc3: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Changer / Remplacer Photo</label>
                    <label className="w-full px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-lg cursor-pointer text-xs font-semibold flex items-center justify-center gap-2 transition">
                      <span>📁</span> Choisir une photo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, vishnu_image: url }))}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* VISHNU PHOTO DISPLAY SETTINGS (COMPLETE / NO-CUT) */}
              {vieLocaleData.vishnu_image && (
                <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-semibold text-gray-800 mb-1">Format d'affichage (Sans coupure)</label>
                    <select
                      value={vieLocaleData.vishnu_fit || 'contain'}
                      onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_fit: e.target.value })}
                      className="w-full px-2 py-1.5 border rounded bg-white text-xs"
                    >
                      <option value="contain">Image Complète Entière (contain - pas de coupure)</option>
                      <option value="cover">Remplir le cercle (cover - centré)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-800 mb-1">Forme des coins / Rayon</label>
                    <select
                      value={vieLocaleData.vishnu_radius !== undefined ? vieLocaleData.vishnu_radius : (vieLocaleData.vishnu_fit === 'contain' ? '12px' : '50%')}
                      onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_radius: e.target.value })}
                      className="w-full px-2 py-1.5 border rounded bg-white text-xs"
                    >
                      <option value="0px">Carré (0px)</option>
                      <option value="12px">Coins arrondis doux (12px)</option>
                      <option value="24px">Coins très arrondis (24px)</option>
                      <option value="50%">Cercle complet (50%)</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-3 pt-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!vieLocaleData.vishnu_shadow}
                        onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_shadow: e.target.checked })}
                        className="rounded"
                      />
                      <span>Ombre portée (Shadow)</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setVieLocaleData({ ...vieLocaleData, vishnu_image: '' })}
                      className="text-red-600 hover:text-red-700 text-xs underline ml-auto"
                    >
                      Supprimer la photo
                    </button>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-200">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Texte du Lien (Bas de section)</label>
                  <input
                    type="text"
                    value={vieLocaleData.vishnu_link_text || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_link_text: e.target.value })}
                    placeholder="Échanger avec notre équipe"
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">URL du Lien</label>
                  <input
                    type="text"
                    value={vieLocaleData.vishnu_link_url || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_link_url: e.target.value })}
                    placeholder="/creer-mon-voyage"
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
              </div>
            </div>

            {/* PANEL 4: XAVIER */}
            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 space-y-4">
              <span className="inline-block px-2.5 py-0.5 bg-gray-200 text-gray-700 text-xs font-semibold rounded">Écran 5</span>
              <h3 className="text-base font-bold text-gray-900">Xavier (Relation Voyageurs France)</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Rôle / Kicker</label>
                  <input
                    type="text"
                    value={vieLocaleData.xavier_role || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_role: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Titre</label>
                  <input
                    type="text"
                    value={vieLocaleData.xavier_title || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_title: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Monogramme (Cercle)</label>
                  <input
                    type="text"
                    value={vieLocaleData.xavier_monogram || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_monogram: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                    placeholder="X"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 1</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.xavier_desc1 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_desc1: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 2</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.xavier_desc2 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_desc2: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Photo (Upload ou URL)</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={vieLocaleData.xavier_image || ''}
                      onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_image: e.target.value })}
                      placeholder="URL ou laisser vide pour afficher le Monogramme 'X'"
                      className="flex-1 px-3 py-2 border rounded-lg bg-white text-sm"
                    />
                    <label className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg cursor-pointer text-xs font-semibold flex items-center">
                      Upload
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, xavier_image: url }))}
                      />
                    </label>
                    {vieLocaleData.xavier_image && (
                      <button
                        type="button"
                        onClick={() => setVieLocaleData({ ...vieLocaleData, xavier_image: '' })}
                        className="px-2.5 py-1 text-xs text-rose-600 hover:bg-rose-50 rounded border border-rose-200"
                        title="Supprimer la photo et revenir au Monogramme"
                      >
                        ✕ Retirer
                      </button>
                    )}
                  </div>
                  {vieLocaleData.xavier_image && (
                    <div className="mt-2 flex items-center gap-3 p-2 bg-white rounded border">
                      <img src={vieLocaleData.xavier_image} alt="Preview Xavier" className="h-12 w-12 object-cover rounded-full border" />
                      <span className="text-xs text-gray-500 truncate flex-1">{vieLocaleData.xavier_image}</span>
                    </div>
                  )}
                  <p className="text-[11px] text-gray-400 mt-1">Si une photo est renseignée, elle s'affiche à la place du monogramme sur le site.</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Texte alternatif de la photo (Alt)</label>
                  <input
                    type="text"
                    value={vieLocaleData.xavier_image_alt || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_image_alt: e.target.value })}
                    placeholder="Xavier - Relation Voyageurs France"
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                  {vieLocaleData.xavier_image && (
                    <div className="mt-3 p-2.5 bg-amber-50 rounded-lg border border-amber-200 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <label className="block font-semibold text-gray-800 mb-1">Affichage (Sans coupure)</label>
                        <select
                          value={vieLocaleData.xavier_fit || 'contain'}
                          onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_fit: e.target.value })}
                          className="w-full px-2 py-1 border rounded bg-white text-xs"
                        >
                          <option value="contain">Image Complète Entière (contain)</option>
                          <option value="cover">Remplir cercle (cover)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-semibold text-gray-800 mb-1">Coins / Rayon</label>
                        <select
                          value={vieLocaleData.xavier_radius !== undefined ? vieLocaleData.xavier_radius : (vieLocaleData.xavier_fit === 'cover' ? '50%' : '0px')}
                          onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_radius: e.target.value })}
                          className="w-full px-2 py-1 border rounded bg-white text-xs"
                        >
                          <option value="0px">Carré / Logo (0px)</option>
                          <option value="12px">Coins arrondis (12px)</option>
                          <option value="50%">Cercle (50%)</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Dedicated Save for Xavier */}
              <div className="flex items-center justify-between pt-3 border-t mt-3">
                <span className="text-xs text-gray-500">Modifiez la photo, le titre ou la bio de Xavier puis enregistrez.</span>
                <button
                  type="button"
                  onClick={() => saveSection('vie-locale', vieLocaleData, 'Écran Xavier (Photo & Contenu)')}
                  disabled={saving}
                  className="px-5 py-2 bg-emerald-700 text-white font-semibold rounded-lg hover:bg-emerald-800 transition text-xs shadow-sm flex items-center gap-1.5"
                >
                  ✓ Enregistrer Xavier
                </button>
              </div>
            </div>

            {/* PANEL 5: SHIV LAL */}
            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 space-y-4">
              <span className="inline-block px-2.5 py-0.5 bg-gray-200 text-gray-700 text-xs font-semibold rounded">Écran 6</span>
              <h3 className="text-base font-bold text-gray-900">Shiv Lal (Suivi des dossiers - Fort Photo)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Rôle / Kicker</label>
                  <input
                    type="text"
                    value={vieLocaleData.shiv_role || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, shiv_role: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Titre</label>
                  <input
                    type="text"
                    value={vieLocaleData.shiv_title || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, shiv_title: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 1</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.shiv_desc1 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, shiv_desc1: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 2</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.shiv_desc2 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, shiv_desc2: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Photo Fort (Upload)</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, shiv_image: url }))}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-xs"
                  />
                  {vieLocaleData.shiv_image && (
                    <div className="mt-2 flex items-center gap-2">
                      <img src={vieLocaleData.shiv_image} alt="Preview" className="h-14 w-20 object-cover rounded border" />
                      <span className="text-xs text-gray-500 truncate">{vieLocaleData.shiv_image}</span>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Texte alternatif de l'image (Alt)</label>
                  <input
                    type="text"
                    value={vieLocaleData.shiv_image_alt || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, shiv_image_alt: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Save Buttons */}
            <div className="flex gap-4 pt-4 border-t">
              <button
                type="button"
                onClick={() => saveSection('vie-locale', vieLocaleData, 'Séquence 6 Écrans')}
                disabled={saving}
                className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm shadow"
              >
                {saving ? 'Enregistrement...' : 'Enregistrer la Séquence Équipe'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser cette séquence aux valeurs par défaut ?')) {
                    setVieLocaleData(DEFAULT_VIE_LOCALE);
                    saveSection('vie-locale', DEFAULT_VIE_LOCALE, 'Séquence 6 Écrans (Reset)');
                  }
                }}
                disabled={saving}
                className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm transition"
              >
                Réinitialiser Contenu
              </button>
              <button
                type="button"
                onClick={() => setShowVieLocaleTheme(!showVieLocaleTheme)}
                className="px-4 py-2.5 border border-indigo-200 bg-indigo-50 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-100 transition text-sm ml-auto flex items-center gap-2"
              >
                🎨 {showVieLocaleTheme ? 'Masquer Theme & Styling' : 'Theme & Styling'}
              </button>
            </div>

            {/* THEME & STYLING ACCORDION FOR VIE LOCALE / 6 PANELS */}
            {showVieLocaleTheme && (
              <div className="mt-6 pt-6 border-t border-indigo-100 bg-indigo-50/40 p-5 rounded-xl space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Séquence Sombre · Theme & Styling</h3>
                    <p className="text-xs text-gray-600">Personnalisez le fond sombre (#303737), les titres dorés/blancs, les polices et espacements des 6 panneaux.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => saveSection('vie-locale-theme', vieLocaleTheme, 'Theme Séquence Sombre')}
                      disabled={saving}
                      className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-xs shadow-sm"
                    >
                      Enregistrer Theme
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Réinitialiser le style de la séquence aux valeurs par défaut ?')) {
                          setVieLocaleTheme(DEFAULT_VIE_LOCALE_THEME);
                          saveSection('vie-locale-theme', DEFAULT_VIE_LOCALE_THEME, 'Theme Séquence Sombre (Reset)');
                        }
                      }}
                      className="px-4 py-2 border border-gray-300 bg-white rounded-lg text-xs text-gray-700 hover:bg-gray-50"
                    >
                      Reset Theme
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <HeroThemeControls
                    title="Conteneur Global Sombre (Background, Hauteur)"
                    value={vieLocaleTheme.section || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      section: { ...vieLocaleTheme.section, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 1 (Mission) - Sur-titre Kicker (Couleur, Taille, Espacement)"
                    value={vieLocaleTheme.missionKicker || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      missionKicker: { ...vieLocaleTheme.missionKicker, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 1 (Mission) - Titre H2 (Couleur, Police, Taille, Marges)"
                    value={vieLocaleTheme.missionTitle || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      missionTitle: { ...vieLocaleTheme.missionTitle, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 1 (Mission) - Description (Couleur, Taille, Interligne)"
                    value={vieLocaleTheme.missionDesc || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      missionDesc: { ...vieLocaleTheme.missionDesc, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 1 (Mission) - Notice Défilement (Couleur, Taille)"
                    value={vieLocaleTheme.missionScrollNotice || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      missionScrollNotice: { ...vieLocaleTheme.missionScrollNotice, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 2 (Voyageurs) - Titre H2 (Couleur, Police, Taille)"
                    value={vieLocaleTheme.voyageursTitle || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      voyageursTitle: { ...vieLocaleTheme.voyageursTitle, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 2 (Voyageurs) - Description (Couleur, Taille)"
                    value={vieLocaleTheme.voyageursDesc || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      voyageursDesc: { ...vieLocaleTheme.voyageursDesc, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 2 (Voyageurs) - Photo (Taille, Coins Arrondis)"
                    value={vieLocaleTheme.voyageursImage || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      voyageursImage: { ...vieLocaleTheme.voyageursImage, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 3 (Accueillants) - Titre H2 (Couleur, Police, Taille)"
                    value={vieLocaleTheme.accueillentTitle || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      accueillentTitle: { ...vieLocaleTheme.accueillentTitle, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 3 (Accueillants) - Description (Couleur, Taille)"
                    value={vieLocaleTheme.accueillentDesc || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      accueillentDesc: { ...vieLocaleTheme.accueillentDesc, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 3 (Accueillants) - Photo (Taille, Coins Arrondis)"
                    value={vieLocaleTheme.accueillentImage || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      accueillentImage: { ...vieLocaleTheme.accueillentImage, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneaux 4, 5, 6 (Équipe) - Titres Noms (Couleur, Police, Taille)"
                    value={vieLocaleTheme.title || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      title: { ...vieLocaleTheme.title, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneaux 4, 5, 6 (Équipe) - Biographies & Descriptions (Couleur, Taille)"
                    value={vieLocaleTheme.desc1 || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      desc1: { ...vieLocaleTheme.desc1, [k]: v },
                      desc2: { ...vieLocaleTheme.desc2, [k]: v },
                      desc3: { ...vieLocaleTheme.desc3, [k]: v }
                    })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-indigo-200">
                  <button
                    type="button"
                    onClick={() => saveSection('vie-locale-theme', vieLocaleTheme, 'Theme Séquence Sombre')}
                    disabled={saving}
                    className="px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-sm shadow-sm"
                  >
                    Enregistrer Theme Séquence Sombre
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SECTION 3: CONFIANCE & WHY INDEORA */}
        <div className="space-y-8">
          {/* PREPARER / TRUST */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">4. Pourquoi nous confier votre voyage</h2>
                <p className="text-xs text-gray-500">
                  Section des 4 piliers de confiance sur fond sombre sur <code>/a-propos</code>.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => saveSection('preparer', preparerData, 'Pourquoi nous confier votre voyage')}
                  disabled={saving}
                  className="px-4 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-xs shadow flex items-center gap-1.5"
                >
                  <span>💾</span>
                  <span>{saving ? 'Enregistrement...' : 'Enregistrer'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Voulez-vous réinitialiser cette section aux valeurs par défaut ?')) {
                      setPreparerData(DEFAULT_PREPARER);
                      saveSection('preparer', DEFAULT_PREPARER, 'Pourquoi nous confier votre voyage (Reset)');
                    }
                  }}
                  disabled={saving}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-xs transition flex items-center gap-1.5"
                >
                  <span>↺</span>
                  <span>Réinitialiser</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPreparerTheme(!showPreparerTheme)}
                  className="px-3 py-2 border border-purple-300 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
                >
                  <span>🎨</span>
                  <span>{showPreparerTheme ? 'Masquer Thème' : 'Thème & Style'}</span>
                </button>
              </div>
            </div>

            {/* THEME & STYLING PANEL */}
            {showPreparerTheme && (
              <div className="p-5 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200 space-y-5 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-purple-900 flex items-center gap-2">
                    <span>🎨</span> Thème & Style : 4. Pourquoi nous confier votre voyage
                  </h3>
                  <span className="text-xs text-purple-600 bg-purple-100 px-2.5 py-1 rounded-full">
                    Synchronisé en temps réel avec <code>/a-propos</code>
                  </span>
                </div>

                <div className="space-y-4">
                  <HeroThemeControls
                    title="Section Conteneur (Background, Marges, Bordure, Padding)"
                    value={preparerTheme.section || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      section: { ...preparerTheme.section, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Sur-titre / Kicker (Couleur, Police, Taille, Espacement)"
                    value={preparerTheme.eyebrow || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      eyebrow: { ...preparerTheme.eyebrow, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre Principal (Couleur, Police, Taille, Marges)"
                    value={preparerTheme.title || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      title: { ...preparerTheme.title, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Grille des Piliers / Grid (Gap, Espacement)"
                    value={preparerTheme.grid || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      grid: { ...preparerTheme.grid, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Cartes des Piliers / Article (Background, Padding, Bordure)"
                    value={preparerTheme.article || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      article: { ...preparerTheme.article, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Icônes SVG des Piliers (Couleur, Taille)"
                    value={preparerTheme.icon || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      icon: { ...preparerTheme.icon, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre de Pilier (Couleur, Police, Taille, Marges)"
                    value={preparerTheme.articleTitle || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      articleTitle: { ...preparerTheme.articleTitle, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Description de Pilier (Couleur, Taille, Interligne)"
                    value={preparerTheme.articleDesc || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      articleDesc: { ...preparerTheme.articleDesc, [k]: v }
                    })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-purple-200">
                  <button
                    type="button"
                    onClick={() => saveSection('preparer-theme', preparerTheme, 'Thème Pourquoi nous confier')}
                    disabled={saving}
                    className="px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 text-xs font-semibold shadow"
                  >
                    {saving ? 'Enregistrement...' : 'Enregistrer le Thème'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm('Réinitialiser le style de cette section ?')) {
                        setPreparerTheme(DEFAULT_PREPARER_THEME);
                        saveSection('preparer-theme', DEFAULT_PREPARER_THEME, 'Thème Pourquoi nous confier (Reset)');
                      }
                    }}
                    disabled={saving}
                    className="px-4 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-100 text-xs font-semibold"
                  >
                    Réinitialiser le Thème
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre</label>
                <input
                  type="text"
                  value={preparerData.eyebrow || ''}
                  onChange={(e) => setPreparerData({ ...preparerData, eyebrow: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Titre</label>
                <input
                  type="text"
                  value={preparerData.title || ''}
                  onChange={(e) => setPreparerData({ ...preparerData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
            </div>

            <div className="pt-2">
              <h3 className="text-sm font-bold text-gray-800 mb-3">4 Piliers de Confiance</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { num: 1, defaultTitle: 'Une équipe sur place.' },
                  { num: 2, defaultTitle: 'Des échanges en français.' },
                  { num: 3, defaultTitle: 'Un parcours qui vous ressemble.' },
                  { num: 4, defaultTitle: 'Des interlocuteurs identifiés.' }
                ].map(({ num, defaultTitle }) => (
                  <div key={num} className="p-3 bg-gray-50 rounded-lg border space-y-2">
                    <label className="block text-xs font-semibold text-gray-700">Pilier {num} - {defaultTitle}</label>
                    <input
                      type="text"
                      value={preparerData[`box${num}_title`] || ''}
                      onChange={(e) => setPreparerData({ ...preparerData, [`box${num}_title`]: e.target.value })}
                      placeholder="Titre du pilier"
                      className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                    />
                    <textarea
                      rows="2"
                      value={preparerData[`box${num}_desc`] || ''}
                      onChange={(e) => setPreparerData({ ...preparerData, [`box${num}_desc`]: e.target.value })}
                      placeholder="Description du pilier"
                      className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                    ></textarea>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t">
              <button
                type="button"
                onClick={() => saveSection('preparer', preparerData, 'Pourquoi nous confier votre voyage')}
                disabled={saving}
                className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm shadow"
              >
                {saving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser cette section aux valeurs par défaut ?')) {
                    setPreparerData(DEFAULT_PREPARER);
                    saveSection('preparer', DEFAULT_PREPARER, 'Pourquoi nous confier votre voyage (Reset)');
                  }
                }}
                disabled={saving}
                className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm transition"
              >
                Réinitialiser
              </button>
            </div>
          </div>

          {/* WHY INDEORA */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">5. Les 4 Engagements Indeora</h2>
                <p className="text-xs text-gray-500">
                  Section des engagements et garanties Indeora sur <code>/a-propos</code>.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => saveSection('why', whyData, 'Why Indeora')}
                  disabled={saving}
                  className="px-4 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-xs shadow flex items-center gap-1.5"
                >
                  <span>💾</span>
                  <span>{saving ? 'Enregistrement...' : 'Enregistrer'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Voulez-vous réinitialiser cette section aux valeurs par défaut ?')) {
                      setWhyData(DEFAULT_WHY);
                      saveSection('why', DEFAULT_WHY, 'Why Indeora (Reset)');
                    }
                  }}
                  disabled={saving}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-xs transition flex items-center gap-1.5"
                >
                  <span>↺</span>
                  <span>Réinitialiser</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowWhyTheme(!showWhyTheme)}
                  className="px-3 py-2 border border-purple-300 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
                >
                  <span>🎨</span>
                  <span>{showWhyTheme ? 'Masquer Thème' : 'Thème & Style'}</span>
                </button>
              </div>
            </div>

            {/* THEME & STYLING PANEL */}
            {showWhyTheme && (
              <div className="p-5 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200 space-y-5 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-purple-900 flex items-center gap-2">
                    <span>🎨</span> Thème & Style : 5. Les 4 Engagements Indeora
                  </h3>
                  <span className="text-xs text-purple-600 bg-purple-100 px-2.5 py-1 rounded-full">
                    Synchronisé en temps réel avec <code>/a-propos</code>
                  </span>
                </div>

                <div className="space-y-4">
                  <HeroThemeControls
                    title="Section Conteneur (Background, Marges, Bordure, Padding)"
                    value={whyTheme.section || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      section: { ...whyTheme.section, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Bloc En-tête / Heading (Margin, Padding)"
                    value={whyTheme.heading || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      heading: { ...whyTheme.heading, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Sur-titre / Eyebrow (Couleur, Police, Taille, Espacement)"
                    value={whyTheme.eyebrow || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      eyebrow: { ...whyTheme.eyebrow, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre Principal (Couleur, Police, Taille, Marges)"
                    value={whyTheme.title || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      title: { ...whyTheme.title, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Texte en Italique / Accent (Couleur, Style)"
                    value={whyTheme.titleEm || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      titleEm: { ...whyTheme.titleEm, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Lien d'équipe (Couleur, Police, Taille, Espacement)"
                    value={whyTheme.link || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      link: { ...whyTheme.link, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Grille des 4 Cartes / Grid (Gap, Espacement)"
                    value={whyTheme.grid || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      grid: { ...whyTheme.grid, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Cartes d'Engagement / Article (Background, Padding, Bordure, Coins arrondis)"
                    value={whyTheme.article || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      article: { ...whyTheme.article, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Illustration / Icône (Taille, Marges)"
                    value={whyTheme.illustration || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      illustration: { ...whyTheme.illustration, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre d'Engagement / Box Title (Couleur, Police, Taille)"
                    value={whyTheme.boxTitle || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      boxTitle: { ...whyTheme.boxTitle, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Description d'Engagement / Box Desc (Couleur, Taille, Interligne)"
                    value={whyTheme.boxDesc || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      boxDesc: { ...whyTheme.boxDesc, [k]: v }
                    })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-purple-200">
                  <button
                    type="button"
                    onClick={() => saveSection('why-theme', whyTheme, 'Thème Why Indeora')}
                    disabled={saving}
                    className="px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 text-xs font-semibold shadow"
                  >
                    {saving ? 'Enregistrement...' : 'Enregistrer le Thème'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm('Réinitialiser le style de cette section ?')) {
                        setWhyTheme(DEFAULT_WHY_THEME);
                        saveSection('why-theme', DEFAULT_WHY_THEME, 'Thème Why Indeora (Reset)');
                      }
                    }}
                    disabled={saving}
                    className="px-4 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-100 text-xs font-semibold"
                  >
                    Réinitialiser le Thème
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre</label>
                <input
                  type="text"
                  value={whyData.eyebrow || ''}
                  onChange={(e) => setWhyData({ ...whyData, eyebrow: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Texte Lien</label>
                <input
                  type="text"
                  value={whyData.linkText || ''}
                  onChange={(e) => setWhyData({ ...whyData, linkText: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Début du Titre</label>
                <input
                  type="text"
                  value={whyData.title_start || ''}
                  onChange={(e) => setWhyData({ ...whyData, title_start: e.target.value })}
                  placeholder="Pourquoi voyager "
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Titre mis en valeur (Italique)</label>
                <input
                  type="text"
                  value={whyData.title_em || ''}
                  onChange={(e) => setWhyData({ ...whyData, title_em: e.target.value })}
                  placeholder="avec Indeora ?"
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">URL du Lien</label>
                <input
                  type="text"
                  value={whyData.linkUrl || ''}
                  onChange={(e) => setWhyData({ ...whyData, linkUrl: e.target.value })}
                  placeholder="/a-propos"
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(num => (
                <div key={num} className="p-3 bg-gray-50 rounded-lg border space-y-2">
                  <label className="block text-xs font-semibold text-gray-700">Engagement {num}</label>
                  <input
                    type="text"
                    value={whyData[`box${num}_title`] || ''}
                    onChange={(e) => setWhyData({ ...whyData, [`box${num}_title`]: e.target.value })}
                    placeholder="Titre"
                    className="w-full px-3 py-1.5 border rounded bg-white text-sm font-medium"
                  />
                  <textarea
                    rows="2"
                    value={whyData[`box${num}_desc`] || ''}
                    onChange={(e) => setWhyData({ ...whyData, [`box${num}_desc`]: e.target.value })}
                    placeholder="Description"
                    className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                  ></textarea>
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-4 border-t">
              <button
                type="button"
                onClick={() => saveSection('why', whyData, 'Why Indeora')}
                disabled={saving}
                className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm shadow"
              >
                {saving ? 'Enregistrement...' : 'Enregistrer Engagements'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser cette section aux valeurs par défaut ?')) {
                    setWhyData(DEFAULT_WHY);
                    saveSection('why', DEFAULT_WHY, 'Why Indeora (Reset)');
                  }
                }}
                disabled={saving}
                className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm transition"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 4: CTA */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">6. Appel à l'action (CTA)</h2>
              <p className="text-xs text-gray-500">
                Bandeau d'appel à l'action final avec image de fond sur <code>/a-propos</code>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => saveSection('cta', ctaData, 'CTA')}
                disabled={saving}
                className="px-4 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-xs shadow flex items-center gap-1.5"
              >
                <span>💾</span>
                <span>{saving ? 'Enregistrement...' : 'Enregistrer CTA'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser le CTA aux valeurs par défaut ?')) {
                    setCtaData(DEFAULT_CTA);
                    saveSection('cta', DEFAULT_CTA, 'CTA (Reset)');
                  }
                }}
                disabled={saving}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-xs transition flex items-center gap-1.5"
              >
                <span>↺</span>
                <span>Réinitialiser</span>
              </button>
              <button
                type="button"
                onClick={() => setShowCtaTheme(!showCtaTheme)}
                className="px-3 py-2 border border-purple-300 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
              >
                <span>🎨</span>
                <span>{showCtaTheme ? 'Masquer Thème' : 'Thème & Style'}</span>
              </button>
            </div>
          </div>

          {/* THEME & STYLING PANEL */}
          {showCtaTheme && (
            <div className="p-5 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200 space-y-5 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-purple-900 flex items-center gap-2">
                  <span>🎨</span> Thème & Style : 6. Appel à l'action (CTA)
                </h3>
                <span className="text-xs text-purple-600 bg-purple-100 px-2.5 py-1 rounded-full">
                  Synchronisé en temps réel avec <code>/a-propos</code>
                </span>
              </div>

              <div className="space-y-4">
                <HeroThemeControls
                  title="Section Conteneur (Background, Marges, Bordure, Padding)"
                  value={ctaTheme.section || {}}
                  onChange={(k, v) => setCtaTheme({
                    ...ctaTheme,
                    section: { ...ctaTheme.section, [k]: v }
                  })}
                />

                <HeroThemeControls
                  title="Sur-titre / Eyebrow (Couleur, Police, Taille, Espacement)"
                  value={ctaTheme.eyebrow || {}}
                  onChange={(k, v) => setCtaTheme({
                    ...ctaTheme,
                    eyebrow: { ...ctaTheme.eyebrow, [k]: v }
                  })}
                />

                <HeroThemeControls
                  title="Titre Principal (Couleur, Police, Taille, Marges)"
                  value={ctaTheme.title || {}}
                  onChange={(k, v) => setCtaTheme({
                    ...ctaTheme,
                    title: { ...ctaTheme.title, [k]: v }
                  })}
                />

                <HeroThemeControls
                  title="Description (Couleur, Police, Taille, Interligne)"
                  value={ctaTheme.desc || {}}
                  onChange={(k, v) => setCtaTheme({
                    ...ctaTheme,
                    desc: { ...ctaTheme.desc, [k]: v }
                  })}
                />

                <HeroThemeControls
                  title="Bouton d'Action (Couleur, Background, Padding, Bordure, Rayon)"
                  value={ctaTheme.button || {}}
                  onChange={(k, v) => setCtaTheme({
                    ...ctaTheme,
                    button: { ...ctaTheme.button, [k]: v }
                  })}
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-purple-200">
                <button
                  type="button"
                  onClick={() => saveSection('cta-theme', ctaTheme, 'Thème CTA')}
                  disabled={saving}
                  className="px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 text-xs font-semibold shadow"
                >
                  {saving ? 'Enregistrement...' : 'Enregistrer le Thème'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Réinitialiser le style du CTA ?')) {
                      setCtaTheme(DEFAULT_CTA_THEME);
                      saveSection('cta-theme', DEFAULT_CTA_THEME, 'Thème CTA (Reset)');
                    }
                  }}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-100 text-xs font-semibold"
                >
                  Réinitialiser le Thème
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre</label>
              <input
                type="text"
                value={ctaData.eyebrow || ''}
                onChange={(e) => setCtaData({ ...ctaData, eyebrow: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Titre</label>
              <input
                type="text"
                value={ctaData.title || ''}
                onChange={(e) => setCtaData({ ...ctaData, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
            <textarea
              rows="2"
              value={ctaData.desc || ''}
              onChange={(e) => setCtaData({ ...ctaData, desc: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
            ></textarea>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Texte du bouton</label>
              <input
                type="text"
                value={ctaData.buttonText || ''}
                onChange={(e) => setCtaData({ ...ctaData, buttonText: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Lien du bouton</label>
              <input
                type="text"
                value={ctaData.buttonLink || ''}
                onChange={(e) => setCtaData({ ...ctaData, buttonLink: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Image de fond (URL ou Téléversement)</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              <input
                type="text"
                value={ctaData.image || ''}
                onChange={(e) => setCtaData({ ...ctaData, image: e.target.value })}
                placeholder="/varanasi-opt-1600.webp"
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              />
              <div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, url => setCtaData({ ...ctaData, image: url }))}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-xs"
                />
                {ctaData.image && (
                  <div className="mt-2 flex items-center gap-2">
                    <img src={ctaData.image} alt="Preview CTA" className="h-12 w-20 object-cover rounded border" />
                    <span className="text-xs text-gray-500 truncate">{ctaData.image}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              onClick={() => saveSection('cta', ctaData, 'CTA')}
              disabled={saving}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm shadow"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer CTA'}
            </button>
            <button
              type="button"
              onClick={() => {
                if (confirm('Voulez-vous réinitialiser le CTA aux valeurs par défaut ?')) {
                  setCtaData(DEFAULT_CTA);
                  saveSection('cta', DEFAULT_CTA, 'CTA (Reset)');
                }
              }}
              disabled={saving}
              className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm transition"
            >
              Réinitialiser
            </button>
          </div>
        </div>
      </div>
  );
}
