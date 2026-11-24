'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  image: "/indeora-values-original-opt-1200.webp",
  imageAlt: "Photographie du site Indeora : les temples sculptés d’Ellora",
  eyebrow: "L’ESPRIT INDEORA",
  title: "Voyager moins vite.\nRessentir davantage.",
  desc: "Une Inde humaine, vivante et sensible. Notre façon de voyager commence par l’attention que l’on porte aux lieux et à ceux qui les habitent."
};

const DEFAULT_HERO_THEME = {
  section: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '100%', height: '' },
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

const DEFAULT_STORIES = [
  {
    id: "lecture-1",
    image: "/south-reference-opt-942.webp",
    imageAlt: "Le temps retrouve sa place.",
    eyebrow: "NOTRE PHILOSOPHIE",
    titleStart: "Le temps retrouve ",
    titleEm: "sa place.",
    desc1: "Nous croyons qu’un beau voyage ne se résume pas à une liste de lieux visités. Une conversation, un atelier ou un paysage peuvent laisser une empreinte plus profonde qu’une journée trop remplie.",
    desc2: "Nous accordons les trajets, les découvertes et les pauses à votre rythme. Le programme donne un fil conducteur, sans retirer au voyage sa part de curiosité.",
    linkText: "",
    linkUrl: "",
    reverse: false
  },
  {
    id: "lecture-2",
    image: "/artisan-reference-opt-946.webp",
    imageAlt: "Là où les histoires commencent.",
    eyebrow: "LES RENCONTRES",
    titleStart: "Là où les histoires ",
    titleEm: "commencent.",
    desc1: "Les traditions se transmettent dans les ateliers, les maisons et les lieux de pratique. Nous cherchons des découvertes qui permettent de comprendre ce que l’on regarde.",
    desc2: "Une rencontre n’est pas une scène que l’on impose. Elle se prépare avec les interlocuteurs locaux, en respectant leurs disponibilités et leurs habitudes.",
    linkText: "Découvrir les savoir-faire",
    linkUrl: "/rencontres-artisans",
    reverse: true
  },
  {
    id: "lecture-3",
    image: "/jaipur-opt-960.webp",
    imageAlt: "L’exception dans les détails.",
    eyebrow: "LE CONFORT ET LE CARACTÈRE",
    titleStart: "L’exception ",
    titleEm: "dans les détails.",
    desc1: "Un hébergement bien placé, un accueil attentif et une journée qui respire : les détails rendent l’expérience plus fluide. Le confort se choisit selon votre manière de voyager.",
    desc2: "Nous présentons les adresses et les prestations retenues avant réservation. Une maison patrimoniale, un hôtel contemporain ou une halte au bord de l’eau racontent chacun une autre Inde.",
    linkText: "Choisir les adresses",
    linkUrl: "/hebergements-charme",
    reverse: false
  },
  {
    id: "lecture-4",
    image: "/guide-reference-opt-942.webp",
    imageAlt: "Se laisser surprendre. Se sentir accompagné.",
    eyebrow: "VOTRE LIBERTÉ",
    titleStart: "Se laisser surprendre. ",
    titleEm: "Se sentir accompagné.",
    desc1: "Un chauffeur privé, des guides pour les étapes choisies et une équipe francophone sur place : nous préparons l’organisation pour vous permettre de vivre le voyage sereinement.",
    desc2: "La préparation reste une conversation. Nous discutons de vos attentes, des contraintes et des choix qui comptent pour vous avant de confirmer votre parcours.",
    linkText: "Notre façon de créer votre voyage",
    linkUrl: "/voyage-sur-mesure",
    reverse: true
  }
];

const DEFAULT_STORIES_THEME = {
  section: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '100%', height: '' },
  photo: { backgroundColor: '', margin: '', padding: '', width: '', maxWidth: '' },
  image: { width: '100%', height: '', objectFit: 'cover', objectPosition: 'center', margin: '', padding: '', borderRadius: '' },
  copy: { backgroundColor: '', margin: '', padding: '', width: '', maxWidth: '' },
  eyebrow: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  title: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  desc1: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  desc2: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  link: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' }
};

const DEFAULT_CTA = {
  eyebrow: "VOTRE HISTOIRE RESTE À ÉCRIRE",
  titleStart: "Une envie d’Inde ? ",
  titleEm: "Parlons-en.",
  desc: "Partagez vos dates, vos envies et votre façon de voyager. Nous imaginons votre parcours ensemble, en français.",
  buttonText: "Créons votre voyage",
  buttonUrl: "/creer-mon-voyage"
};

const DEFAULT_CTA_THEME = {
  section: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '100%', height: '' },
  leftCol: { backgroundColor: '', margin: '', padding: '', width: '', maxWidth: '' },
  rightCol: { backgroundColor: '', margin: '', padding: '', width: '', maxWidth: '' },
  eyebrow: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  title: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  desc: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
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

export default function EspritIndeoraAdmin() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const [hero, setHero] = useState(DEFAULT_HERO);
  const [heroTheme, setHeroTheme] = useState(DEFAULT_HERO_THEME);
  const [showHeroTheme, setShowHeroTheme] = useState(false);

  const [postage, setPostage] = useState(DEFAULT_POSTAGE);
  const [postageTheme, setPostageTheme] = useState(DEFAULT_POSTAGE_THEME);
  const [showPostageTheme, setShowPostageTheme] = useState(false);

  const [stories, setStories] = useState(DEFAULT_STORIES);
  const [storiesTheme, setStoriesTheme] = useState(DEFAULT_STORIES_THEME);
  const [showStoriesTheme, setShowStoriesTheme] = useState(false);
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
      const [hRes, htRes, pRes, ptRes, sRes, stRes, cRes, ctRes, wRes, wtRes] = await Promise.all([
        fetch('/api/admin/esprit-indeora/hero').then(r => r.json()).catch(() => null),
        fetch('/api/admin/esprit-indeora/hero-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/esprit-indeora/postage').then(r => r.json()).catch(() => null),
        fetch('/api/admin/esprit-indeora/postage-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/esprit-indeora/stories').then(r => r.json()).catch(() => null),
        fetch('/api/admin/esprit-indeora/stories-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/esprit-indeora/cta').then(r => r.json()).catch(() => null),
        fetch('/api/admin/esprit-indeora/cta-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/esprit-indeora/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/esprit-indeora/why-theme').then(r => r.json()).catch(() => null)
      ]);

      if (hRes?.data) setHero(hRes.data);
      if (htRes?.data) setHeroTheme(htRes.data);
      if (pRes?.data) setPostage(pRes.data);
      if (ptRes?.data) setPostageTheme(ptRes.data);
      if (sRes?.data) setStories(sRes.data);
      if (stRes?.data) setStoriesTheme(stRes.data);
      if (cRes?.data) setCta(cRes.data);
      if (ctRes?.data) setCtaTheme(ctRes.data);
      if (wRes?.data) setWhy(wRes.data);
      if (wtRes?.data) setWhyTheme(wtRes.data);
    } catch (err) {
      console.error('Error fetching esprit-indeora admin data:', err);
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
    setHeroTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: val
      }
    }));
  };

  const handlePostageThemeChange = (element, field, val) => {
    setPostageTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: val
      }
    }));
  };

  const handleStoriesThemeChange = (element, field, val) => {
    setStoriesTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: val
      }
    }));
  };

  const handleCtaThemeChange = (element, field, val) => {
    setCtaTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: val
      }
    }));
  };

  const handleWhyThemeChange = (element, field, val) => {
    setWhyTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: val
      }
    }));
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-2 text-gray-600">Chargement de la page Esprit Indeora...</p>
      </div>
    );
  }

  return (
    <div className="p-8 h-full overflow-y-auto w-full pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion de la page : L’Esprit Indeora</h1>
          <p className="text-gray-500 mt-1">
            Modifiez le contenu, les images et les styles (Theme & Styling). Toutes les modifications s’affichent instantanément sur le site public.
          </p>
        </div>
        <div className="flex gap-4">
          <Link
            href="/esprit-indeora"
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
              onClick={() => resetSection('/api/admin/esprit-indeora/hero', DEFAULT_HERO, setHero, 'Hero Section')}
              disabled={saving}
              className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition"
            >
              Réinitialiser Hero
            </button>
            <button
              onClick={() => saveSection('/api/admin/esprit-indeora/hero', hero, 'Hero Section')}
              disabled={saving}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-sm transition"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer Hero'}
            </button>
          </div>
        </div>

        {/* HERO CONTENT FORM */}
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

        {/* HERO THEME & STYLING CONTROLS */}
        {showHeroTheme && (
          <div className="mt-8 pt-6 border-t border-purple-200 bg-purple-50/40 p-6 rounded-xl border">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-purple-200 gap-4">
              <div>
                <h3 className="text-lg font-bold text-purple-900">1. Hero Section — Theme & Styling</h3>
                <p className="text-xs text-purple-700">
                  Personnalisez les couleurs, polices, tailles et marges du Hero. Les changements s’appliquent en direct sur le frontend.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => resetSection('/api/admin/esprit-indeora/hero-theme', DEFAULT_HERO_THEME, setHeroTheme, 'Hero Theme')}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 bg-white text-purple-800 hover:bg-purple-100 rounded-lg text-xs font-medium transition"
                >
                  Réinitialiser Style Hero
                </button>
                <button
                  type="button"
                  onClick={() => saveSection('/api/admin/esprit-indeora/hero-theme', heroTheme, 'Hero Theme')}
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
              onClick={() => resetSection('/api/admin/esprit-indeora/postage', DEFAULT_POSTAGE, setPostage, 'Bandeau Signature')}
              disabled={saving}
              className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition"
            >
              Réinitialiser Bandeau
            </button>
            <button
              onClick={() => saveSection('/api/admin/esprit-indeora/postage', postage, 'Bandeau Signature')}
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

        {/* POSTAGE THEME & STYLING CONTROLS */}
        {showPostageTheme && (
          <div className="mt-8 pt-6 border-t border-purple-200 bg-purple-50/40 p-6 rounded-xl border">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-purple-200 gap-4">
              <div>
                <h3 className="text-lg font-bold text-purple-900">2. Bandeau Signature — Theme & Styling</h3>
                <p className="text-xs text-purple-700">
                  Personnalisez les couleurs de fond, polices, tailles et marges du Bandeau Signature. Les changements s’appliquent en direct sur le frontend.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => resetSection('/api/admin/esprit-indeora/postage-theme', DEFAULT_POSTAGE_THEME, setPostageTheme, 'Postage Theme')}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 bg-white text-purple-800 hover:bg-purple-100 rounded-lg text-xs font-medium transition"
                >
                  Réinitialiser Style Bandeau
                </button>
                <button
                  type="button"
                  onClick={() => saveSection('/api/admin/esprit-indeora/postage-theme', postageTheme, 'Postage Theme')}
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

      {/* 3. STORIES SECTION (4 STORY ROWS WITH IMAGES) */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b pb-4 gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">3. Articles & Récits (4 Blocs avec Photos)</h2>
            <p className="text-sm text-gray-500">Chaque bloc contient une image, un eyebrow, des titres et paragraphes.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowStoriesTheme(!showStoriesTheme)}
              className="px-4 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-lg text-sm font-medium transition"
            >
              {showStoriesTheme ? 'Masquer Theme & Styling' : '🎨 Theme & Styling'}
            </button>
            <button
              onClick={() => resetSection('/api/admin/esprit-indeora/stories', DEFAULT_STORIES, setStories, 'Articles & Récits')}
              disabled={saving}
              className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition"
            >
              Réinitialiser les 4 Récits
            </button>
            <button
              onClick={() => saveSection('/api/admin/esprit-indeora/stories', stories, 'Articles & Récits')}
              disabled={saving}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-sm transition"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer les 4 Récits'}
            </button>
          </div>
        </div>

        {/* STORIES THEME & STYLING CONTROLS */}
        {showStoriesTheme && (
          <div className="mb-8 p-6 border border-purple-200 bg-purple-50/40 rounded-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-purple-200 gap-4">
              <div>
                <h3 className="text-lg font-bold text-purple-900">3. Articles & Récits — Theme & Styling</h3>
                <p className="text-xs text-purple-700">
                  Personnalisez les couleurs, polices, espacements et mise en page des 4 récits. Les modifications s'affichent en direct sur le site.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => resetSection('/api/admin/esprit-indeora/stories-theme', DEFAULT_STORIES_THEME, setStoriesTheme, 'Stories Theme')}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 bg-white text-purple-800 hover:bg-purple-100 rounded-lg text-xs font-medium transition"
                >
                  Réinitialiser Style Récits
                </button>
                <button
                  type="button"
                  onClick={() => saveSection('/api/admin/esprit-indeora/stories-theme', storiesTheme, 'Stories Theme')}
                  disabled={saving}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-medium shadow-sm transition"
                >
                  {saving ? 'Enregistrement...' : 'Enregistrer Style Récits'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <ThemeControls
                title="Conteneur principal du Récit (Section Wrapper)"
                value={{ ...DEFAULT_STORIES_THEME.section, ...(storiesTheme.section || {}) }}
                onChange={(f, v) => handleStoriesThemeChange('section', f, v)}
              />
              <ThemeControls
                title="Bloc Photo / Illustration (Photo Wrapper)"
                value={{ ...DEFAULT_STORIES_THEME.photo, ...(storiesTheme.photo || {}) }}
                onChange={(f, v) => handleStoriesThemeChange('photo', f, v)}
              />
              <ThemeControls
                title="Image du Récit (Image Tag)"
                value={{ ...DEFAULT_STORIES_THEME.image, ...(storiesTheme.image || {}) }}
                onChange={(f, v) => handleStoriesThemeChange('image', f, v)}
              />
              <ThemeControls
                title="Bloc Textes (Copy Wrapper)"
                value={{ ...DEFAULT_STORIES_THEME.copy, ...(storiesTheme.copy || {}) }}
                onChange={(f, v) => handleStoriesThemeChange('copy', f, v)}
              />
              <ThemeControls
                title="Sur-titre (Eyebrow)"
                value={{ ...DEFAULT_STORIES_THEME.eyebrow, ...(storiesTheme.eyebrow || {}) }}
                onChange={(f, v) => handleStoriesThemeChange('eyebrow', f, v)}
              />
              <ThemeControls
                title="Titre Principal (Title)"
                value={{ ...DEFAULT_STORIES_THEME.title, ...(storiesTheme.title || {}) }}
                onChange={(f, v) => handleStoriesThemeChange('title', f, v)}
              />
              <ThemeControls
                title="Description 1 (Paragraphe 1)"
                value={{ ...DEFAULT_STORIES_THEME.desc1, ...(storiesTheme.desc1 || {}) }}
                onChange={(f, v) => handleStoriesThemeChange('desc1', f, v)}
              />
              <ThemeControls
                title="Description 2 (Paragraphe 2)"
                value={{ ...DEFAULT_STORIES_THEME.desc2, ...(storiesTheme.desc2 || {}) }}
                onChange={(f, v) => handleStoriesThemeChange('desc2', f, v)}
              />
              <ThemeControls
                title="Lien texte (Link)"
                value={{ ...DEFAULT_STORIES_THEME.link, ...(storiesTheme.link || {}) }}
                onChange={(f, v) => handleStoriesThemeChange('link', f, v)}
              />
            </div>
          </div>
        )}

        <div className="space-y-8">
          {stories.map((story, idx) => (
            <div key={idx} className="p-5 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-sm text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                  Récit #{idx + 1} — {story.id}
                </span>
                <span className="text-xs text-gray-400">Position : {story.reverse ? 'Image à droite' : 'Image à gauche'}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left: Texts */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Eyebrow</label>
                    <input
                      type="text"
                      value={story.eyebrow || ''}
                      onChange={(e) => {
                        const updated = [...stories];
                        updated[idx].eyebrow = e.target.value;
                        setStories(updated);
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Titre (Début)</label>
                      <input
                        type="text"
                        value={story.titleStart || ''}
                        onChange={(e) => {
                          const updated = [...stories];
                          updated[idx].titleStart = e.target.value;
                          setStories(updated);
                        }}
                        className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Titre (Italique / Accent)</label>
                      <input
                        type="text"
                        value={story.titleEm || ''}
                        onChange={(e) => {
                          const updated = [...stories];
                          updated[idx].titleEm = e.target.value;
                          setStories(updated);
                        }}
                        className="w-full px-3 py-2 border rounded-lg text-sm bg-white italic"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Description 1</label>
                    <textarea
                      rows={2}
                      value={story.desc1 || ''}
                      onChange={(e) => {
                        const updated = [...stories];
                        updated[idx].desc1 = e.target.value;
                        setStories(updated);
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Description 2</label>
                    <textarea
                      rows={2}
                      value={story.desc2 || ''}
                      onChange={(e) => {
                        const updated = [...stories];
                        updated[idx].desc2 = e.target.value;
                        setStories(updated);
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Lien texte (optionnel)</label>
                      <input
                        type="text"
                        value={story.linkText || ''}
                        onChange={(e) => {
                          const updated = [...stories];
                          updated[idx].linkText = e.target.value;
                          setStories(updated);
                        }}
                        className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Lien URL (optionnel)</label>
                      <input
                        type="text"
                        value={story.linkUrl || ''}
                        onChange={(e) => {
                          const updated = [...stories];
                          updated[idx].linkUrl = e.target.value;
                          setStories(updated);
                        }}
                        className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Right: Image */}
                <div className="space-y-3 bg-white p-4 rounded-lg border border-gray-200">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Image URL</label>
                    <input
                      type="text"
                      value={story.image || ''}
                      onChange={(e) => {
                        const updated = [...stories];
                        updated[idx].image = e.target.value;
                        setStories(updated);
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm mb-2"
                    />
                    <div className="flex items-center gap-3">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e, (url) => {
                            const updated = [...stories];
                            updated[idx].image = url;
                            setStories(updated);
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
                      value={story.imageAlt || ''}
                      onChange={(e) => {
                        const updated = [...stories];
                        updated[idx].imageAlt = e.target.value;
                        setStories(updated);
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm"
                    />
                  </div>

                  {story.image && (
                    <div className="mt-2">
                      <span className="text-xs text-gray-400 block mb-1">Aperçu :</span>
                      <img
                        src={story.image}
                        alt="Aperçu récit"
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

      {/* 4. SIGNATURE CTA */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b pb-4 gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">4. Section Appel à l'Action (Signature CTA)</h2>
            <p className="text-sm text-gray-500">Bloc d’invitation à créer son voyage.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCtaTheme(!showCtaTheme)}
              className="px-4 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-lg text-sm font-medium transition"
            >
              {showCtaTheme ? 'Masquer Theme & Styling' : '🎨 Theme & Styling'}
            </button>
            <button
              onClick={() => resetSection('/api/admin/esprit-indeora/cta', DEFAULT_CTA, setCta, 'Signature CTA')}
              disabled={saving}
              className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition"
            >
              Réinitialiser CTA
            </button>
            <button
              onClick={() => saveSection('/api/admin/esprit-indeora/cta', cta, 'Signature CTA')}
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
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Titre (Début)</label>
              <input
                type="text"
                value={cta.titleStart || ''}
                onChange={(e) => setCta({ ...cta, titleStart: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Titre (Italique)</label>
              <input
                type="text"
                value={cta.titleEm || ''}
                onChange={(e) => setCta({ ...cta, titleEm: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm italic"
              />
            </div>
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

        {/* CTA THEME & STYLING CONTROLS */}
        {showCtaTheme && (
          <div className="mt-8 pt-6 border-t border-purple-200 bg-purple-50/40 p-6 rounded-xl border">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-purple-200 gap-4">
              <div>
                <h3 className="text-lg font-bold text-purple-900">4. Section Appel à l'Action — Theme & Styling</h3>
                <p className="text-xs text-purple-700">
                  Personnalisez les couleurs de fond, polices, boutons et marges du bloc CTA. Les changements s’appliquent en direct sur le frontend.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => resetSection('/api/admin/esprit-indeora/cta-theme', DEFAULT_CTA_THEME, setCtaTheme, 'CTA Theme')}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 bg-white text-purple-800 hover:bg-purple-100 rounded-lg text-xs font-medium transition"
                >
                  Réinitialiser Style CTA
                </button>
                <button
                  type="button"
                  onClick={() => saveSection('/api/admin/esprit-indeora/cta-theme', ctaTheme, 'CTA Theme')}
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
                title="Colonne Gauche (Left Column Wrapper)"
                value={{ ...DEFAULT_CTA_THEME.leftCol, ...(ctaTheme.leftCol || {}) }}
                onChange={(f, v) => handleCtaThemeChange('leftCol', f, v)}
              />
              <ThemeControls
                title="Colonne Droite (Right Column Wrapper)"
                value={{ ...DEFAULT_CTA_THEME.rightCol, ...(ctaTheme.rightCol || {}) }}
                onChange={(f, v) => handleCtaThemeChange('rightCol', f, v)}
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
              onClick={() => resetSection('/api/admin/esprit-indeora/why', DEFAULT_WHY, setWhy, 'Pourquoi voyager avec Indeora')}
              disabled={saving}
              className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition"
            >
              Réinitialiser Cartes
            </button>
            <button
              onClick={() => saveSection('/api/admin/esprit-indeora/why', why, 'Pourquoi voyager avec Indeora')}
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

        {/* WHY THEME & STYLING CONTROLS */}
        {showWhyTheme && (
          <div className="mt-8 pt-6 border-t border-purple-200 bg-purple-50/40 p-6 rounded-xl border">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-purple-200 gap-4">
              <div>
                <h3 className="text-lg font-bold text-purple-900">5. Pourquoi voyager avec Indeora — Theme & Styling</h3>
                <p className="text-xs text-purple-700">
                  Personnalisez les couleurs de fond, polices, cartes et espacements de la section Pourquoi voyager avec Indeora.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => resetSection('/api/admin/esprit-indeora/why-theme', DEFAULT_WHY_THEME, setWhyTheme, 'Why Theme')}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 bg-white text-purple-800 hover:bg-purple-100 rounded-lg text-xs font-medium transition"
                >
                  Réinitialiser Style Pourquoi
                </button>
                <button
                  type="button"
                  onClick={() => saveSection('/api/admin/esprit-indeora/why-theme', whyTheme, 'Why Theme')}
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
