'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  breadcrumbHome: "Accueil",
  breadcrumbText: "Expériences en Inde — rencontres, saveurs et nature",
  image: "/artisan-reference-opt-946.webp",
  imageAlt: "Les moments qui restent.",
  eyebrow: "EXPÉRIENCES EN INDE",
  title: "Les moments\nqui restent.",
  desc: "Un voyage se raconte souvent à travers ses détails. Voici quelques façons de rencontrer l’Inde, à construire avec vous."
};

const DEFAULT_HERO_THEME = {
  section: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '100%', height: '' },
  breadcrumbs: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  image: { width: '100%', height: '', objectFit: 'cover', objectPosition: 'center', margin: '', padding: '', borderRadius: '' },
  content: { backgroundColor: '', margin: '', padding: '', width: '', maxWidth: '' },
  eyebrow: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  title: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  desc: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' }
};

const DEFAULT_POSTAGE = {
  eyebrow: "VOYAGER AUTREMENT",
  title: "L’Inde commence là où les itinéraires s’arrêtent.",
  desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
};

const DEFAULT_POSTAGE_THEME = {
  section: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '', height: '', gap: '' },
  copy: { backgroundColor: '', margin: '', padding: '', width: '', maxWidth: '' },
  eyebrow: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  title: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  desc: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  seal: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '', height: '' }
};

const DEFAULT_CARDS = [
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

const DEFAULT_CARDS_THEME = {
  section: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '100%', height: '' },
  grid: { backgroundColor: '', margin: '', padding: '', width: '', maxWidth: '', gap: '' },
  card: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '' },
  image: { width: '100%', height: '', objectFit: 'cover', objectPosition: 'center', margin: '', padding: '', borderRadius: '' },
  cardBody: { backgroundColor: '', margin: '', padding: '', width: '', maxWidth: '' },
  eyebrow: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  title: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  desc: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  link: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' }
};

const DEFAULT_CTA = {
  eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
  title: "Et si nous en parlions ?",
  desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
  buttonText: "Créons votre voyage",
  buttonUrl: "/creer-mon-voyage?envie=Votre%20voyage%20en%20Inde"
};

const DEFAULT_CTA_THEME = {
  section: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '100%', height: '' },
  eyebrow: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  title: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'center', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  desc: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'center', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  button: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'center', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '', border: '', borderRadius: '' }
};

const DEFAULT_WHY = {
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

const DEFAULT_WHY_THEME = {
  section: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '100%', height: '' },
  heading: { backgroundColor: '', margin: '', padding: '', width: '', maxWidth: '' },
  eyebrow: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  title: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  link: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  grid: { backgroundColor: '', margin: '', padding: '', width: '', maxWidth: '', gap: '' },
  card: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '' },
  cardTitle: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  cardDesc: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' }
};

function ThemeControls({ title, value, onChange }) {
  const labels = {
    color: 'Couleur du texte', backgroundColor: 'Couleur de fond', fontSize: 'Taille de police',
    fontWeight: 'Épaisseur police', fontFamily: 'Famille de police', textAlign: 'Alignement texte',
    textTransform: 'Transformation texte', letterSpacing: 'Espacement lettres', lineHeight: 'Hauteur de ligne',
    margin: 'Margin (Marge ext)', padding: 'Padding (Marge int)', border: 'Bordure', borderRadius: 'Rayon bordure (Radius)',
    width: 'Largeur (Width)', maxWidth: 'Largeur max', height: 'Hauteur (Height)', gap: 'Espacement (Gap)',
    objectFit: 'Ajustement image (Fit)', objectPosition: 'Position image'
  };

  const choices = {
    textAlign: ['left', 'center', 'right', 'justify'],
    textTransform: ['none', 'uppercase', 'lowercase', 'capitalize'],
    objectFit: ['cover', 'contain', 'fill', 'none', 'scale-down']
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h5 className="font-semibold text-gray-800 text-sm mb-3">{title}</h5>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {Object.keys(value).map((field) => (
          <label key={field} className="block">
            <span className="block text-xs text-gray-600 mb-1">{labels[field] || field}</span>
            {choices[field] ? (
              <select
                value={value[field] ?? ''}
                onChange={(e) => onChange(field, e.target.value)}
                className="w-full px-2.5 py-1.5 border rounded-lg text-xs bg-white"
              >
                <option value="">Par défaut</option>
                {choices[field].map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : field.toLowerCase().includes('color') ? (
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={value[field] && value[field].startsWith('#') ? value[field] : '#ffffff'}
                  onChange={(e) => onChange(field, e.target.value)}
                  className="w-8 h-8 p-0 border rounded cursor-pointer"
                />
                <input
                  type="text"
                  placeholder="#000000 ou rgba"
                  value={value[field] ?? ''}
                  onChange={(e) => onChange(field, e.target.value)}
                  className="w-full px-2.5 py-1.5 border rounded-lg text-xs bg-white"
                />
              </div>
            ) : (
              <input
                type="text"
                placeholder="ex: 16px, 0 auto"
                value={value[field] ?? ''}
                onChange={(e) => onChange(field, e.target.value)}
                className="w-full px-2.5 py-1.5 border rounded-lg text-xs bg-white"
              />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function ExperiencesAdmin() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const [hero, setHero] = useState(DEFAULT_HERO);
  const [heroTheme, setHeroTheme] = useState(DEFAULT_HERO_THEME);
  const [showHeroTheme, setShowHeroTheme] = useState(false);

  const [postage, setPostage] = useState(DEFAULT_POSTAGE);
  const [postageTheme, setPostageTheme] = useState(DEFAULT_POSTAGE_THEME);
  const [showPostageTheme, setShowPostageTheme] = useState(false);

  const [cards, setCards] = useState(DEFAULT_CARDS);
  const [cardsTheme, setCardsTheme] = useState(DEFAULT_CARDS_THEME);
  const [showCardsTheme, setShowCardsTheme] = useState(false);

  const [cta, setCta] = useState(DEFAULT_CTA);
  const [ctaTheme, setCtaTheme] = useState(DEFAULT_CTA_THEME);
  const [showCtaTheme, setShowCtaTheme] = useState(false);

  const [why, setWhy] = useState(DEFAULT_WHY);
  const [whyTheme, setWhyTheme] = useState(DEFAULT_WHY_THEME);
  const [showWhyTheme, setShowWhyTheme] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [hRes, htRes, pRes, ptRes, cRes, ctRes, ctaRes, ctatRes, wRes, wtRes] = await Promise.all([
        fetch('/api/admin/experiences/hero').then(r => r.json()).catch(() => null),
        fetch('/api/admin/experiences/hero-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/experiences/postage').then(r => r.json()).catch(() => null),
        fetch('/api/admin/experiences/postage-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/experiences/cards').then(r => r.json()).catch(() => null),
        fetch('/api/admin/experiences/cards-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/experiences/cta').then(r => r.json()).catch(() => null),
        fetch('/api/admin/experiences/cta-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/experiences/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/experiences/why-theme').then(r => r.json()).catch(() => null)
      ]);

      if (hRes?.data) setHero(hRes.data);
      if (htRes?.data) setHeroTheme(htRes.data);
      if (pRes?.data) setPostage(pRes.data);
      if (ptRes?.data) setPostageTheme(ptRes.data);
      if (cRes?.data) setCards(cRes.data);
      if (ctRes?.data) setCardsTheme(ctRes.data);
      if (ctaRes?.data) setCta(ctaRes.data);
      if (ctatRes?.data) setCtaTheme(ctatRes.data);
      if (wRes?.data) setWhy(wRes.data);
      if (wtRes?.data) setWhyTheme(wtRes.data);
    } catch (err) {
      console.error('Error fetching experiences admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.url) {
        callback(data.url);
      } else {
        alert(data.error || 'Erreur lors de l’upload');
      }
    } catch (err) {
      console.error('Upload error:', err);
      alert('Erreur lors de l’upload de l’image');
    }
  };

  const saveSection = async (endpoint, data, name) => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const resData = await res.json();
      if (resData.success) {
        setMessage({ type: 'success', text: `${name} enregistré avec succès !` });
      } else {
        setMessage({ type: 'error', text: resData.message || 'Erreur lors de la sauvegarde.' });
      }
    } catch (err) {
      console.error(err);
      setMessage({ type: 'error', text: 'Erreur réseau.' });
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  const resetSection = async (endpoint, defaultData, setter, name) => {
    if (!confirm(`Voulez-vous vraiment réinitialiser "${name}" avec les valeurs par défaut ?`)) {
      return;
    }
    setter(defaultData);
    await saveSection(endpoint, defaultData, `${name} (Réinitialisé)`);
  };

  const handleHeroThemeChange = (element, field, val) => {
    setHeroTheme(prev => ({ ...prev, [element]: { ...(prev[element] || {}), [field]: val } }));
  };
  const handlePostageThemeChange = (element, field, val) => {
    setPostageTheme(prev => ({ ...prev, [element]: { ...(prev[element] || {}), [field]: val } }));
  };
  const handleCardsThemeChange = (element, field, val) => {
    setCardsTheme(prev => ({ ...prev, [element]: { ...(prev[element] || {}), [field]: val } }));
  };
  const handleCtaThemeChange = (element, field, val) => {
    setCtaTheme(prev => ({ ...prev, [element]: { ...(prev[element] || {}), [field]: val } }));
  };
  const handleWhyThemeChange = (element, field, val) => {
    setWhyTheme(prev => ({ ...prev, [element]: { ...(prev[element] || {}), [field]: val } }));
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-2 text-gray-600">Chargement de la page Expériences...</p>
      </div>
    );
  }

  return (
    <div className="p-8 h-full overflow-y-auto w-full pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion de la page : Expériences</h1>
          <p className="text-gray-500 mt-1">
            Modifiez le contenu, les images et les styles. Toutes les modifications s’affichent instantanément sur le site public.
          </p>
        </div>
        <div className="flex gap-4">
          <Link
            href="/experiences"
            target="_blank"
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg text-sm font-medium transition shadow-sm"
          >
            Voir la page en direct ↗
          </Link>
        </div>
      </div>

      {message && (
        <div
          className={`p-4 mb-6 rounded-lg font-medium text-sm ${
            message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-red-100 text-red-800 border border-red-200'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* 1. HERO SECTION */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b pb-4 gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">1. Hero Section (Image principale)</h2>
            <p className="text-sm text-gray-500">Image de fond / couverture en haut de la page.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowHeroTheme(!showHeroTheme)}
              className="px-4 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-lg text-sm font-medium transition"
            >
              {showHeroTheme ? 'Masquer Theme & Styling' : '🎨 Theme & Styling'}
            </button>
            <button
              onClick={() => resetSection('/api/admin/experiences/hero', DEFAULT_HERO, setHero, 'Hero Section')}
              disabled={saving}
              className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition"
            >
              Réinitialiser Hero
            </button>
            <button
              onClick={() => saveSection('/api/admin/experiences/hero', hero, 'Hero Section')}
              disabled={saving}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-sm transition"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer Hero'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Sur-titre (Eyebrow)</label>
              <input
                type="text"
                value={hero.eyebrow || ''}
                onChange={(e) => setHero({ ...hero, eyebrow: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Titre principal</label>
              <textarea
                rows={2}
                value={hero.title || ''}
                onChange={(e) => setHero({ ...hero, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Description</label>
              <textarea
                rows={3}
                value={hero.desc || ''}
                onChange={(e) => setHero({ ...hero, desc: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
          </div>

          <div className="space-y-4 bg-gray-50 p-4 rounded-lg border">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Image URL</label>
              <input
                type="text"
                value={hero.image || ''}
                onChange={(e) => setHero({ ...hero, image: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm mb-2"
              />
              <div className="flex items-center gap-3">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, (url) => setHero({ ...hero, image: url }))}
                  className="text-xs text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Image Alt Text</label>
              <input
                type="text"
                value={hero.imageAlt || ''}
                onChange={(e) => setHero({ ...hero, imageAlt: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>

            {hero.image && (
              <div className="mt-3">
                <span className="text-xs text-gray-400 block mb-1">Aperçu :</span>
                <img
                  src={hero.image}
                  alt="Aperçu hero"
                  className="w-full h-36 object-cover rounded-md border"
                />
              </div>
            )}
          </div>
        </div>

        {/* HERO THEME CONTROLS */}
        {showHeroTheme && (
          <div className="mt-8 pt-6 border-t border-purple-200 bg-purple-50/40 p-6 rounded-xl border">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-purple-200 gap-4">
              <div>
                <h3 className="text-lg font-bold text-purple-900">1. Hero Section — Theme & Styling</h3>
                <p className="text-xs text-purple-700">
                  Personnalisez les couleurs, polices, tailles et marges du Hero.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => resetSection('/api/admin/experiences/hero-theme', DEFAULT_HERO_THEME, setHeroTheme, 'Hero Theme')}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 bg-white text-purple-800 hover:bg-purple-100 rounded-lg text-xs font-medium transition"
                >
                  Réinitialiser Style Hero
                </button>
                <button
                  type="button"
                  onClick={() => saveSection('/api/admin/experiences/hero-theme', heroTheme, 'Hero Theme')}
                  disabled={saving}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-medium shadow-sm transition"
                >
                  {saving ? 'Enregistrement...' : 'Enregistrer Style Hero'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <ThemeControls
                title="Conteneur principal du Hero (Section)"
                value={{ ...DEFAULT_HERO_THEME.section, ...(heroTheme.section || {}) }}
                onChange={(f, v) => handleHeroThemeChange('section', f, v)}
              />
              <ThemeControls
                title="Fil d'Ariane (Breadcrumbs)"
                value={{ ...DEFAULT_HERO_THEME.breadcrumbs, ...(heroTheme.breadcrumbs || {}) }}
                onChange={(f, v) => handleHeroThemeChange('breadcrumbs', f, v)}
              />
              <ThemeControls
                title="Image du Hero (Image)"
                value={{ ...DEFAULT_HERO_THEME.image, ...(heroTheme.image || {}) }}
                onChange={(f, v) => handleHeroThemeChange('image', f, v)}
              />
              <ThemeControls
                title="Bloc Contenu Textes (Content Wrapper)"
                value={{ ...DEFAULT_HERO_THEME.content, ...(heroTheme.content || {}) }}
                onChange={(f, v) => handleHeroThemeChange('content', f, v)}
              />
              <ThemeControls
                title="Sur-titre (Eyebrow)"
                value={{ ...DEFAULT_HERO_THEME.eyebrow, ...(heroTheme.eyebrow || {}) }}
                onChange={(f, v) => handleHeroThemeChange('eyebrow', f, v)}
              />
              <ThemeControls
                title="Titre Principal (Title)"
                value={{ ...DEFAULT_HERO_THEME.title, ...(heroTheme.title || {}) }}
                onChange={(f, v) => handleHeroThemeChange('title', f, v)}
              />
              <ThemeControls
                title="Description (Desc)"
                value={{ ...DEFAULT_HERO_THEME.desc, ...(heroTheme.desc || {}) }}
                onChange={(f, v) => handleHeroThemeChange('desc', f, v)}
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. POSTAGE STRIP */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b pb-4 gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">2. Bandeau Signature (Postage Strip)</h2>
            <p className="text-sm text-gray-500">Bandeau avec le tampon signature Indeora.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowPostageTheme(!showPostageTheme)}
              className="px-4 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-lg text-sm font-medium transition"
            >
              {showPostageTheme ? 'Masquer Theme & Styling' : '🎨 Theme & Styling'}
            </button>
            <button
              onClick={() => resetSection('/api/admin/experiences/postage', DEFAULT_POSTAGE, setPostage, 'Bandeau Signature')}
              disabled={saving}
              className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition"
            >
              Réinitialiser Bandeau
            </button>
            <button
              onClick={() => saveSection('/api/admin/experiences/postage', postage, 'Bandeau Signature')}
              disabled={saving}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-sm transition"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer Bandeau'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Eyebrow</label>
            <input
              type="text"
              value={postage.eyebrow || ''}
              onChange={(e) => setPostage({ ...postage, eyebrow: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Titre</label>
            <input
              type="text"
              value={postage.title || ''}
              onChange={(e) => setPostage({ ...postage, title: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Description</label>
            <textarea
              rows={2}
              value={postage.desc || ''}
              onChange={(e) => setPostage({ ...postage, desc: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
        </div>

        {/* POSTAGE THEME CONTROLS */}
        {showPostageTheme && (
          <div className="mt-8 pt-6 border-t border-purple-200 bg-purple-50/40 p-6 rounded-xl border">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-purple-200 gap-4">
              <div>
                <h3 className="text-lg font-bold text-purple-900">2. Bandeau Signature — Theme & Styling</h3>
                <p className="text-xs text-purple-700">
                  Personnalisez les couleurs de fond, polices et marges du Bandeau Signature.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => resetSection('/api/admin/experiences/postage-theme', DEFAULT_POSTAGE_THEME, setPostageTheme, 'Postage Theme')}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 bg-white text-purple-800 hover:bg-purple-100 rounded-lg text-xs font-medium transition"
                >
                  Réinitialiser Style Bandeau
                </button>
                <button
                  type="button"
                  onClick={() => saveSection('/api/admin/experiences/postage-theme', postageTheme, 'Postage Theme')}
                  disabled={saving}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-medium shadow-sm transition"
                >
                  {saving ? 'Enregistrement...' : 'Enregistrer Style Bandeau'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <ThemeControls
                title="Conteneur principal du Bandeau (Section Wrapper)"
                value={{ ...DEFAULT_POSTAGE_THEME.section, ...(postageTheme.section || {}) }}
                onChange={(f, v) => handlePostageThemeChange('section', f, v)}
              />
              <ThemeControls
                title="Bloc Contenu Textes (Copy Wrapper)"
                value={{ ...DEFAULT_POSTAGE_THEME.copy, ...(postageTheme.copy || {}) }}
                onChange={(f, v) => handlePostageThemeChange('copy', f, v)}
              />
              <ThemeControls
                title="Sur-titre (Eyebrow)"
                value={{ ...DEFAULT_POSTAGE_THEME.eyebrow, ...(postageTheme.eyebrow || {}) }}
                onChange={(f, v) => handlePostageThemeChange('eyebrow', f, v)}
              />
              <ThemeControls
                title="Titre Principal (Title)"
                value={{ ...DEFAULT_POSTAGE_THEME.title, ...(postageTheme.title || {}) }}
                onChange={(f, v) => handlePostageThemeChange('title', f, v)}
              />
              <ThemeControls
                title="Description (Desc)"
                value={{ ...DEFAULT_POSTAGE_THEME.desc, ...(postageTheme.desc || {}) }}
                onChange={(f, v) => handlePostageThemeChange('desc', f, v)}
              />
              <ThemeControls
                title="Sceau / Tampon Indeora (Seal Stamp)"
                value={{ ...DEFAULT_POSTAGE_THEME.seal, ...(postageTheme.seal || {}) }}
                onChange={(f, v) => handlePostageThemeChange('seal', f, v)}
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. EXPERIENCES CARDS LIST */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b pb-4 gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">3. Liste des Expériences ({cards.length} Cartes avec Photos)</h2>
            <p className="text-sm text-gray-500">Chaque carte contient une image à la une, un eyebrow, titre, description et lien.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCardsTheme(!showCardsTheme)}
              className="px-4 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-lg text-sm font-medium transition"
            >
              {showCardsTheme ? 'Masquer Theme & Styling' : '🎨 Theme & Styling'}
            </button>
            <button
              onClick={() => resetSection('/api/admin/experiences/cards', DEFAULT_CARDS, setCards, 'Cartes Expériences')}
              disabled={saving}
              className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition"
            >
              Réinitialiser Cartes
            </button>
            <button
              onClick={() => saveSection('/api/admin/experiences/cards', cards, 'Cartes Expériences')}
              disabled={saving}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-sm transition"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer Cartes'}
            </button>
          </div>
        </div>

        {/* CARDS THEME CONTROLS */}
        {showCardsTheme && (
          <div className="mb-8 p-6 border border-purple-200 bg-purple-50/40 rounded-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-purple-200 gap-4">
              <div>
                <h3 className="text-lg font-bold text-purple-900">3. Liste des Cartes — Theme & Styling</h3>
                <p className="text-xs text-purple-700">
                  Personnalisez les couleurs, polices et disposition des cartes d’expériences.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => resetSection('/api/admin/experiences/cards-theme', DEFAULT_CARDS_THEME, setCardsTheme, 'Cards Theme')}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 bg-white text-purple-800 hover:bg-purple-100 rounded-lg text-xs font-medium transition"
                >
                  Réinitialiser Style Cartes
                </button>
                <button
                  type="button"
                  onClick={() => saveSection('/api/admin/experiences/cards-theme', cardsTheme, 'Cards Theme')}
                  disabled={saving}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-medium shadow-sm transition"
                >
                  {saving ? 'Enregistrement...' : 'Enregistrer Style Cartes'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <ThemeControls
                title="Conteneur de la section (Section Wrapper)"
                value={{ ...DEFAULT_CARDS_THEME.section, ...(cardsTheme.section || {}) }}
                onChange={(f, v) => handleCardsThemeChange('section', f, v)}
              />
              <ThemeControls
                title="Grille des Cartes (Cards Grid)"
                value={{ ...DEFAULT_CARDS_THEME.grid, ...(cardsTheme.grid || {}) }}
                onChange={(f, v) => handleCardsThemeChange('grid', f, v)}
              />
              <ThemeControls
                title="Carte Individuelle (Card Wrapper)"
                value={{ ...DEFAULT_CARDS_THEME.card, ...(cardsTheme.card || {}) }}
                onChange={(f, v) => handleCardsThemeChange('card', f, v)}
              />
              <ThemeControls
                title="Image de la Carte (Image Tag)"
                value={{ ...DEFAULT_CARDS_THEME.image, ...(cardsTheme.image || {}) }}
                onChange={(f, v) => handleCardsThemeChange('image', f, v)}
              />
              <ThemeControls
                title="Bloc Contenu Textes (Card Body)"
                value={{ ...DEFAULT_CARDS_THEME.cardBody, ...(cardsTheme.cardBody || {}) }}
                onChange={(f, v) => handleCardsThemeChange('cardBody', f, v)}
              />
              <ThemeControls
                title="Sur-titre (Eyebrow)"
                value={{ ...DEFAULT_CARDS_THEME.eyebrow, ...(cardsTheme.eyebrow || {}) }}
                onChange={(f, v) => handleCardsThemeChange('eyebrow', f, v)}
              />
              <ThemeControls
                title="Titre de la Carte (Title)"
                value={{ ...DEFAULT_CARDS_THEME.title, ...(cardsTheme.title || {}) }}
                onChange={(f, v) => handleCardsThemeChange('title', f, v)}
              />
              <ThemeControls
                title="Description (Desc)"
                value={{ ...DEFAULT_CARDS_THEME.desc, ...(cardsTheme.desc || {}) }}
                onChange={(f, v) => handleCardsThemeChange('desc', f, v)}
              />
              <ThemeControls
                title="Lien / Bouton (Text Link)"
                value={{ ...DEFAULT_CARDS_THEME.link, ...(cardsTheme.link || {}) }}
                onChange={(f, v) => handleCardsThemeChange('link', f, v)}
              />
            </div>
          </div>
        )}

        {/* CARDS LIST EDITORS */}
        <div className="space-y-6">
          {cards.map((card, idx) => (
            <div key={card.id || idx} className="p-5 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-sm text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                    Expérience #{idx + 1} — {card.id}
                  </span>
                  <Link
                    href={`/admin${card.linkUrl}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg shadow-sm transition"
                    title={`Modifier la page ${card.linkUrl}`}
                  >
                    <span>Page</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </Link>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500">Lien : {card.linkUrl}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left: Texts */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Sur-titre (Eyebrow)</label>
                    <input
                      type="text"
                      value={card.eyebrow || ''}
                      onChange={(e) => {
                        const updated = [...cards];
                        updated[idx].eyebrow = e.target.value;
                        setCards(updated);
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Titre</label>
                    <input
                      type="text"
                      value={card.title || ''}
                      onChange={(e) => {
                        const updated = [...cards];
                        updated[idx].title = e.target.value;
                        setCards(updated);
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={card.desc || ''}
                      onChange={(e) => {
                        const updated = [...cards];
                        updated[idx].desc = e.target.value;
                        setCards(updated);
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Lien texte</label>
                      <input
                        type="text"
                        value={card.linkText || ''}
                        onChange={(e) => {
                          const updated = [...cards];
                          updated[idx].linkText = e.target.value;
                          setCards(updated);
                        }}
                        className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Lien URL</label>
                      <input
                        type="text"
                        value={card.linkUrl || ''}
                        onChange={(e) => {
                          const updated = [...cards];
                          updated[idx].linkUrl = e.target.value;
                          setCards(updated);
                        }}
                        className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Right: Image Upload & Preview */}
                <div className="space-y-3 bg-white p-4 rounded-lg border border-gray-200">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Image URL</label>
                    <input
                      type="text"
                      value={card.image || ''}
                      onChange={(e) => {
                        const updated = [...cards];
                        updated[idx].image = e.target.value;
                        setCards(updated);
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm mb-2"
                    />
                    <div className="flex items-center gap-3">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e, (url) => {
                            const updated = [...cards];
                            updated[idx].image = url;
                            setCards(updated);
                          })
                        }
                        className="text-xs text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Image Alt Text</label>
                    <input
                      type="text"
                      value={card.imageAlt || ''}
                      onChange={(e) => {
                        const updated = [...cards];
                        updated[idx].imageAlt = e.target.value;
                        setCards(updated);
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm"
                    />
                  </div>

                  {card.image && (
                    <div className="mt-2">
                      <span className="text-xs text-gray-400 block mb-1">Aperçu :</span>
                      <img
                        src={card.image}
                        alt="Aperçu carte"
                        className="w-full h-36 object-cover rounded-md border"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. PAGE CTA */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b pb-4 gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">4. Section Appel à l'Action (Page CTA)</h2>
            <p className="text-sm text-gray-500">Bloc d’invitation au voyage en bas de page.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCtaTheme(!showCtaTheme)}
              className="px-4 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-lg text-sm font-medium transition"
            >
              {showCtaTheme ? 'Masquer Theme & Styling' : '🎨 Theme & Styling'}
            </button>
            <button
              onClick={() => resetSection('/api/admin/experiences/cta', DEFAULT_CTA, setCta, 'Page CTA')}
              disabled={saving}
              className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition"
            >
              Réinitialiser CTA
            </button>
            <button
              onClick={() => saveSection('/api/admin/experiences/cta', cta, 'Page CTA')}
              disabled={saving}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-sm transition"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer CTA'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Eyebrow</label>
            <input
              type="text"
              value={cta.eyebrow || ''}
              onChange={(e) => setCta({ ...cta, eyebrow: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Titre</label>
            <input
              type="text"
              value={cta.title || ''}
              onChange={(e) => setCta({ ...cta, title: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Description</label>
            <textarea
              rows={2}
              value={cta.desc || ''}
              onChange={(e) => setCta({ ...cta, desc: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Bouton Texte</label>
              <input
                type="text"
                value={cta.buttonText || ''}
                onChange={(e) => setCta({ ...cta, buttonText: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Bouton URL</label>
              <input
                type="text"
                value={cta.buttonUrl || ''}
                onChange={(e) => setCta({ ...cta, buttonUrl: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
          </div>
        </div>

        {/* CTA THEME CONTROLS */}
        {showCtaTheme && (
          <div className="mt-8 pt-6 border-t border-purple-200 bg-purple-50/40 p-6 rounded-xl border">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-purple-200 gap-4">
              <div>
                <h3 className="text-lg font-bold text-purple-900">4. Section Appel à l'Action — Theme & Styling</h3>
                <p className="text-xs text-purple-700">
                  Personnalisez les couleurs de fond, polices et marges du bloc CTA.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => resetSection('/api/admin/experiences/cta-theme', DEFAULT_CTA_THEME, setCtaTheme, 'CTA Theme')}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 bg-white text-purple-800 hover:bg-purple-100 rounded-lg text-xs font-medium transition"
                >
                  Réinitialiser Style CTA
                </button>
                <button
                  type="button"
                  onClick={() => saveSection('/api/admin/experiences/cta-theme', ctaTheme, 'CTA Theme')}
                  disabled={saving}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-medium shadow-sm transition"
                >
                  {saving ? 'Enregistrement...' : 'Enregistrer Style CTA'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <ThemeControls
                title="Conteneur principal du CTA (Section Wrapper)"
                value={{ ...DEFAULT_CTA_THEME.section, ...(ctaTheme.section || {}) }}
                onChange={(f, v) => handleCtaThemeChange('section', f, v)}
              />
              <ThemeControls
                title="Sur-titre (Eyebrow)"
                value={{ ...DEFAULT_CTA_THEME.eyebrow, ...(ctaTheme.eyebrow || {}) }}
                onChange={(f, v) => handleCtaThemeChange('eyebrow', f, v)}
              />
              <ThemeControls
                title="Titre Principal (Title)"
                value={{ ...DEFAULT_CTA_THEME.title, ...(ctaTheme.title || {}) }}
                onChange={(f, v) => handleCtaThemeChange('title', f, v)}
              />
              <ThemeControls
                title="Description (Desc)"
                value={{ ...DEFAULT_CTA_THEME.desc, ...(ctaTheme.desc || {}) }}
                onChange={(f, v) => handleCtaThemeChange('desc', f, v)}
              />
              <ThemeControls
                title="Bouton d'Action (Button)"
                value={{ ...DEFAULT_CTA_THEME.button, ...(ctaTheme.button || {}) }}
                onChange={(f, v) => handleCtaThemeChange('button', f, v)}
              />
            </div>
          </div>
        )}
      </div>

      {/* 5. WHY INDEORA */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b pb-4 gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">5. Pourquoi voyager avec Indeora (4 Cartes)</h2>
            <p className="text-sm text-gray-500">Les piliers de l'agence.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowWhyTheme(!showWhyTheme)}
              className="px-4 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-lg text-sm font-medium transition"
            >
              {showWhyTheme ? 'Masquer Theme & Styling' : '🎨 Theme & Styling'}
            </button>
            <button
              onClick={() => resetSection('/api/admin/experiences/why', DEFAULT_WHY, setWhy, 'Pourquoi voyager avec Indeora')}
              disabled={saving}
              className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition"
            >
              Réinitialiser Cartes
            </button>
            <button
              onClick={() => saveSection('/api/admin/experiences/why', why, 'Pourquoi voyager avec Indeora')}
              disabled={saving}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-sm transition"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer Cartes'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Eyebrow</label>
            <input
              type="text"
              value={why.eyebrow || ''}
              onChange={(e) => setWhy({ ...why, eyebrow: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Titre (Début)</label>
            <input
              type="text"
              value={why.titleStart || ''}
              onChange={(e) => setWhy({ ...why, titleStart: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Titre (Italique)</label>
            <input
              type="text"
              value={why.titleEm || ''}
              onChange={(e) => setWhy({ ...why, titleEm: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm italic"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {why.cards?.map((card, idx) => (
            <div key={idx} className="p-4 bg-gray-50 rounded-lg border flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase">Carte #{idx + 1}</label>
                  {card.image && (
                    <button
                      type="button"
                      onClick={() => {
                        const updated = [...why.cards];
                        updated[idx].image = '';
                        setWhy({ ...why, cards: updated });
                      }}
                      className="text-xs text-red-600 hover:underline"
                    >
                      Supprimer l'image (utiliser icône par défaut)
                    </button>
                  )}
                </div>

                <div className="mb-3">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Titre de la carte</label>
                  <input
                    type="text"
                    value={card.title || ''}
                    onChange={(e) => {
                      const updated = [...why.cards];
                      updated[idx].title = e.target.value;
                      setWhy({ ...why, cards: updated });
                    }}
                    className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                    placeholder="Titre de la carte"
                  />
                </div>

                <div className="mb-3">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={card.desc || ''}
                    onChange={(e) => {
                      const updated = [...why.cards];
                      updated[idx].desc = e.target.value;
                      setWhy({ ...why, cards: updated });
                    }}
                    className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                    placeholder="Description"
                  />
                </div>
              </div>

              {/* Image Upload for Card */}
              <div className="pt-3 border-t border-gray-200 mt-2 bg-white p-3 rounded-lg border">
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                  Image / Illustration de la carte
                </label>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <input
                    type="text"
                    value={card.image || ''}
                    onChange={(e) => {
                      const updated = [...why.cards];
                      updated[idx].image = e.target.value;
                      setWhy({ ...why, cards: updated });
                    }}
                    placeholder="URL de l'image (/exemple.webp) ou uploader"
                    className="flex-1 w-full px-3 py-1.5 border rounded-lg text-xs"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleImageUpload(e, (url) => {
                        const updated = [...why.cards];
                        updated[idx].image = url;
                        setWhy({ ...why, cards: updated });
                      })
                    }
                    className="text-xs text-gray-500 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                </div>

                {card.image && (
                  <div className="mt-2 flex items-center gap-3">
                    <img
                      src={card.image}
                      alt="Aperçu carte"
                      className="w-12 h-12 object-cover rounded-full border shadow-sm"
                    />
                    <span className="text-xs text-green-700 font-medium">Image personnalisée active</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* WHY THEME CONTROLS */}
        {showWhyTheme && (
          <div className="mt-8 pt-6 border-t border-purple-200 bg-purple-50/40 p-6 rounded-xl border">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-purple-200 gap-4">
              <div>
                <h3 className="text-lg font-bold text-purple-900">5. Pourquoi voyager avec Indeora — Theme & Styling</h3>
                <p className="text-xs text-purple-700">
                  Personnalisez les couleurs de fond, polices, cartes et espacements.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => resetSection('/api/admin/experiences/why-theme', DEFAULT_WHY_THEME, setWhyTheme, 'Why Theme')}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 bg-white text-purple-800 hover:bg-purple-100 rounded-lg text-xs font-medium transition"
                >
                  Réinitialiser Style Pourquoi
                </button>
                <button
                  type="button"
                  onClick={() => saveSection('/api/admin/experiences/why-theme', whyTheme, 'Why Theme')}
                  disabled={saving}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-medium shadow-sm transition"
                >
                  {saving ? 'Enregistrement...' : 'Enregistrer Style Pourquoi'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <ThemeControls
                title="Conteneur principal de la Section (Section Wrapper)"
                value={{ ...DEFAULT_WHY_THEME.section, ...(whyTheme.section || {}) }}
                onChange={(f, v) => handleWhyThemeChange('section', f, v)}
              />
              <ThemeControls
                title="Bloc En-tête (Heading Wrapper)"
                value={{ ...DEFAULT_WHY_THEME.heading, ...(whyTheme.heading || {}) }}
                onChange={(f, v) => handleWhyThemeChange('heading', f, v)}
              />
              <ThemeControls
                title="Sur-titre (Eyebrow)"
                value={{ ...DEFAULT_WHY_THEME.eyebrow, ...(whyTheme.eyebrow || {}) }}
                onChange={(f, v) => handleWhyThemeChange('eyebrow', f, v)}
              />
              <ThemeControls
                title="Titre Principal (Title)"
                value={{ ...DEFAULT_WHY_THEME.title, ...(whyTheme.title || {}) }}
                onChange={(f, v) => handleWhyThemeChange('title', f, v)}
              />
              <ThemeControls
                title="Lien En-tête (Link)"
                value={{ ...DEFAULT_WHY_THEME.link, ...(whyTheme.link || {}) }}
                onChange={(f, v) => handleWhyThemeChange('link', f, v)}
              />
              <ThemeControls
                title="Grille des Cartes (Cards Grid)"
                value={{ ...DEFAULT_WHY_THEME.grid, ...(whyTheme.grid || {}) }}
                onChange={(f, v) => handleWhyThemeChange('grid', f, v)}
              />
              <ThemeControls
                title="Carte Individuelle (Card Article)"
                value={{ ...DEFAULT_WHY_THEME.card, ...(whyTheme.card || {}) }}
                onChange={(f, v) => handleWhyThemeChange('card', f, v)}
              />
              <ThemeControls
                title="Titre de la Carte (Card Title)"
                value={{ ...DEFAULT_WHY_THEME.cardTitle, ...(whyTheme.cardTitle || {}) }}
                onChange={(f, v) => handleWhyThemeChange('cardTitle', f, v)}
              />
              <ThemeControls
                title="Description de la Carte (Card Desc)"
                value={{ ...DEFAULT_WHY_THEME.cardDesc, ...(whyTheme.cardDesc || {}) }}
                onChange={(f, v) => handleWhyThemeChange('cardDesc', f, v)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

