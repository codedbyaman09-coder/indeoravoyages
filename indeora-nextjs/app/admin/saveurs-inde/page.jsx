'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Component for Granular Typography & Theme Controls
function ThemeControls({ title, value = {}, onChange }) {
  const labels = {
    color: 'Text Color',
    backgroundColor: 'Background Color',
    fontSize: 'Font Size',
    fontWeight: 'Font Weight',
    fontFamily: 'Font Family',
    textAlign: 'Text Align',
    textTransform: 'Text Transform',
    letterSpacing: 'Letter Spacing',
    lineHeight: 'Line Height',
    margin: 'Margin',
    padding: 'Padding',
    border: 'Border',
    borderRadius: 'Border Radius',
    width: 'Width',
    maxWidth: 'Max Width',
    height: 'Height',
    gap: 'Gap',
    objectFit: 'Object Fit',
    objectPosition: 'Object Position'
  };

  const choices = {
    textAlign: ['left', 'center', 'right', 'justify'],
    textTransform: ['none', 'uppercase', 'lowercase', 'capitalize'],
    objectFit: ['cover', 'contain', 'fill', 'none', 'scale-down']
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h5 className="font-medium text-gray-700 mb-4">{title}</h5>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {Object.keys(value).map((field) => (
          <label key={field} className="block">
            <span className="block text-xs text-gray-500 mb-1">{labels[field] || field}</span>
            {field === 'color' || field === 'backgroundColor' ? (
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={value[field] && value[field].startsWith('#') ? value[field] : '#123f35'}
                  onChange={(e) => onChange(field, e.target.value)}
                  className="w-8 h-8 rounded border border-gray-300 p-0.5 cursor-pointer bg-white"
                />
                <input
                  type="text"
                  value={value[field] || ''}
                  onChange={(e) => onChange(field, e.target.value)}
                  placeholder="#123f35 or transparent"
                  className="w-full px-2 py-1 text-xs border border-gray-300 rounded font-mono bg-white"
                />
              </div>
            ) : choices[field] ? (
              <select
                value={value[field] || ''}
                onChange={(e) => onChange(field, e.target.value)}
                className="w-full px-2 py-1 text-xs border border-gray-300 rounded bg-white"
              >
                <option value="">(Default)</option>
                {choices[field].map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={value[field] || ''}
                onChange={(e) => onChange(field, e.target.value)}
                placeholder="e.g. 10px or 100%"
                className="w-full px-2 py-1 text-xs border border-gray-300 rounded bg-white"
              />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

// Defaults for Saveurs de l'Inde
const DEFAULT_HERO = {
  eyebrow: "EXPÉRIENCES EN INDE",
  title: "Se laisser guider par les saveurs.",
  desc: "Un marché, une recette et le temps de parler de ce qui se partage à table. La cuisine devient une porte d’entrée dans une région.",
  image: "/artisan-reference-opt-946.webp",
  imageAlt: "Se laisser guider par les saveurs."
};

const DEFAULT_HERO_THEME = {
  section: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '100%', height: '' },
  image: { width: '100%', height: '', objectFit: 'cover', objectPosition: 'center', margin: '', padding: '', borderRadius: '' },
  eyebrow: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', textTransform: '', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  title: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', textTransform: '', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  desc: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', textTransform: '', letterSpacing: '', lineHeight: '', margin: '', padding: '' }
};

const DEFAULT_POSTAGE = {
  eyebrow: "VOYAGER AUTREMENT",
  title: "L’Inde commence là où les itinéraires s’arrêtent.",
  desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
};

const DEFAULT_STORY = {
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

const DEFAULT_CTA = {
  eyebrow: "VOTRE FAÇON DE VIVRE L’INDE",
  title: "Une expérience. ",
  titleItalic: "Votre voyage.",
  desc: "Nous intégrons ces découvertes à un parcours réaliste, avec les disponibilités et les prestations confirmées avant réservation.",
  btnText: "Imaginer cette expérience",
  btnLink: "/creer-mon-voyage?envie=saveurs-inde"
};

const DEFAULT_WHY = {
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

export default function AdminSaveursIndePage() {
  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState('');
  const [error, setError] = useState('');

  const [hero, setHero] = useState(DEFAULT_HERO);
  const [heroTheme, setHeroTheme] = useState(DEFAULT_HERO_THEME);
  const [postage, setPostage] = useState(DEFAULT_POSTAGE);
  const [story, setStory] = useState(DEFAULT_STORY);
  const [cta, setCta] = useState(DEFAULT_CTA);
  const [why, setWhy] = useState(DEFAULT_WHY);

  const [savingHero, setSavingHero] = useState(false);
  const [savingHeroTheme, setSavingHeroTheme] = useState(false);
  const [savingPostage, setSavingPostage] = useState(false);
  const [savingStory, setSavingStory] = useState(false);
  const [savingCta, setSavingCta] = useState(false);
  const [savingWhy, setSavingWhy] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const res = await fetch('/api/admin/saveurs-inde');
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            if (json.data.hero) setHero(json.data.hero);
            if (json.data.heroTheme) setHeroTheme({ ...DEFAULT_HERO_THEME, ...json.data.heroTheme });
            if (json.data.postage) setPostage(json.data.postage);
            if (json.data.story) setStory(json.data.story);
            if (json.data.cta) setCta(json.data.cta);
            if (json.data.why) setWhy(json.data.why);
          }
        }
      } catch (err) {
        console.error('Failed to load data:', err);
        setError('Impossible de charger les données.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const showNotification = (msg) => {
    setSaveSuccess(msg);
    setTimeout(() => setSaveSuccess(''), 4000);
  };

  const handleImageUpload = async (e, onUploaded) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (res.ok && data.url) {
        onUploaded(data.url);
        showNotification('Image téléchargée avec succès !');
      } else {
        setError(data.error || 'Erreur lors du téléchargement.');
      }
    } catch (err) {
      console.error(err);
      setError('Erreur serveur lors du téléchargement.');
    }
  };

  const saveSection = async (endpoint, data, setBusy, successMsg) => {
    try {
      setBusy(true);
      setError('');
      const res = await fetch(`/api/admin/saveurs-inde/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        showNotification(successMsg);
      } else {
        setError(json.message || 'Erreur lors de la sauvegarde.');
      }
    } catch (err) {
      console.error(err);
      setError('Erreur serveur lors de la sauvegarde.');
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500 min-h-[50vh] flex items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          Chargement de Saveurs de l’Inde...
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 h-full overflow-y-auto w-full">
      <div className="w-full">
        {/* Top Breadcrumb & Heading */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b border-gray-200 gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <Link href="/admin" className="hover:text-blue-600 transition">Admin</Link>
              <span>/</span>
              <Link href="/admin/experiences" className="hover:text-blue-600 transition">Expériences</Link>
              <span>/</span>
              <span className="text-gray-900 font-medium">Saveurs de l’Inde</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 font-serif">
              Cuisine et découvertes en Inde (Saveurs) — Page Management
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Gérez le contenu éditorial, les photos culinaires, le parcours des marchés et recettes de la page /saveurs-inde.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/saveurs-inde"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border rounded-lg bg-white text-gray-700 hover:bg-gray-50 text-sm font-semibold transition shadow-sm"
            >
              <span>Voir le site</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Notifications */}
        {saveSuccess && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-sm flex items-center gap-2">
            <span className="font-bold">✓</span> {saveSuccess}
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* 1. HERO SECTION FORM */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              1. Hero Section (Haut de page)
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Modifiez le titre, surtitre, texte et l’image principale de la découverte culinaire.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  EYEBROW (SURTITRE)
                </label>
                <input
                  type="text"
                  value={hero.eyebrow || ''}
                  onChange={(e) => setHero({ ...hero, eyebrow: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="EXPÉRIENCES EN INDE"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITLE (TITRE PRINCIPAL)
                </label>
                <input
                  type="text"
                  value={hero.title || ''}
                  onChange={(e) => setHero({ ...hero, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="Se laisser guider par les saveurs."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  DESCRIPTION (SOUS-TITRE)
                </label>
                <textarea
                  value={hero.desc || ''}
                  onChange={(e) => setHero({ ...hero, desc: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm resize-y"
                  rows={3}
                  placeholder="Un marché, une recette et le temps de parler..."
                />
              </div>

              {/* Hero Image */}
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  IMAGE D’ARRIÈRE-PLAN (HERO IMAGE)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    setUploadingImage(true);
                    handleImageUpload(e, (url) => {
                      setHero((prev) => ({ ...prev, image: url }));
                      setUploadingImage(false);
                    });
                  }}
                  disabled={uploadingImage}
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none text-sm bg-white cursor-pointer file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                />
                {uploadingImage && (
                  <p className="text-xs text-emerald-600 mt-1">Téléchargement en cours...</p>
                )}
                <div className="mt-2.5 flex items-center gap-3">
                  <input
                    type="text"
                    value={hero.image || ''}
                    onChange={(e) => setHero({ ...hero, image: e.target.value })}
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-xs text-gray-700 focus:outline-none"
                    placeholder="URL de l'image (ex: /artisan-reference-opt-946.webp)"
                  />
                </div>
                {hero.image && (
                  <div className="mt-3 relative w-full h-44 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                    <img
                      src={hero.image}
                      alt={hero.imageAlt || "Hero Preview"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingHero || loading}
                onClick={() => saveSection('hero', hero, setSavingHero, 'Hero sauvegardé avec succès !')}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingHero ? 'Enregistrement...' : 'Enregistrer le Hero'}
              </button>
              <button
                type="button"
                disabled={savingHero || loading}
                onClick={() => setHero({ ...DEFAULT_HERO })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>

            {/* Hero Theme & Styling */}
            <div className="border-t pt-6 mt-8 space-y-6">
              <div>
                <h4 className="text-base font-bold text-gray-800">Hero Theme & Styling</h4>
                <p className="text-sm text-gray-500 mt-0.5">
                  Personnalisez les styles du Hero (couleurs, polices, dimensions, espacements).
                </p>
              </div>

              {Object.keys(DEFAULT_HERO_THEME).map((element) => (
                <ThemeControls
                  key={element}
                  title={`Hero ${element}`}
                  value={{ ...DEFAULT_HERO_THEME[element], ...(heroTheme[element] || {}) }}
                  onChange={(field, value) =>
                    setHeroTheme((prev) => ({
                      ...prev,
                      [element]: { ...(prev[element] || {}), [field]: value }
                    }))
                  }
                />
              ))}

              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  disabled={savingHeroTheme || loading}
                  onClick={() => saveSection('hero-theme', heroTheme, setSavingHeroTheme, 'Hero Theme sauvegardé avec succès !')}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
                >
                  {savingHeroTheme ? 'Enregistrement...' : 'Enregistrer Hero Theme'}
                </button>
                <button
                  type="button"
                  disabled={savingHeroTheme || loading}
                  onClick={() => setHeroTheme({ ...DEFAULT_HERO_THEME })}
                  className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
                >
                  Réinitialiser Hero Theme
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. POSTAGE STRIP SECTION */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              2. Postage Section (Notre Signature)
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Bandeau de signature et phrase d’ouverture.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  SURTITRE (EYEBROW)
                </label>
                <input
                  type="text"
                  value={postage.eyebrow || ''}
                  onChange={(e) => setPostage({ ...postage, eyebrow: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITRE
                </label>
                <input
                  type="text"
                  value={postage.title || ''}
                  onChange={(e) => setPostage({ ...postage, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  DESCRIPTION
                </label>
                <textarea
                  rows={2}
                  value={postage.desc || ''}
                  onChange={(e) => setPostage({ ...postage, desc: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingPostage || loading}
                onClick={() => saveSection('postage', postage, setSavingPostage, 'Postage sauvegardé avec succès !')}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingPostage ? 'Enregistrement...' : 'Enregistrer Postage'}
              </button>
              <button
                type="button"
                disabled={savingPostage || loading}
                onClick={() => setPostage({ ...DEFAULT_POSTAGE })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* 3. EXPERIENCE STORY (ARTICLES) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              3. Les 3 Étapes de la Découverte Culinaire (Marché & Recette)
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Gérez les 3 étapes (Marché, Recette, Manière de manger) et la photo d'illustration.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  SURTITRE (EYEBROW)
                </label>
                <input
                  type="text"
                  value={story.eyebrow || ''}
                  onChange={(e) => setStory({ ...story, eyebrow: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  IMAGE DE L'EXPÉRIENCE
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={story.image || ''}
                    onChange={(e) => setStory({ ...story, image: e.target.value })}
                    className="flex-1 px-3.5 py-2 border border-gray-300 rounded-lg text-xs"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      handleImageUpload(e, (url) => setStory((prev) => ({ ...prev, image: url })));
                    }}
                    className="text-xs file:py-1 file:px-2 file:rounded file:border file:border-gray-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITRE PRINCIPAL
                </label>
                <input
                  type="text"
                  value={story.title || ''}
                  onChange={(e) => setStory({ ...story, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITRE EN ITALIQUE
                </label>
                <input
                  type="text"
                  value={story.titleItalic || ''}
                  onChange={(e) => setStory({ ...story, titleItalic: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>

            {/* Articles List */}
            <div className="space-y-4 pt-4 border-t">
              {story.articles &&
                story.articles.map((art, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 border rounded-lg space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-sm text-emerald-800">Étape #{art.number || idx + 1}</span>
                      <input
                        type="text"
                        placeholder="Titre"
                        value={art.title || ''}
                        onChange={(e) => {
                          const next = [...story.articles];
                          next[idx].title = e.target.value;
                          setStory({ ...story, articles: next });
                        }}
                        className="flex-1 px-3 py-1.5 border rounded text-xs bg-white font-medium"
                      />
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Description de l'étape"
                      value={art.desc || ''}
                      onChange={(e) => {
                        const next = [...story.articles];
                        next[idx].desc = e.target.value;
                        setStory({ ...story, articles: next });
                      }}
                      className="w-full px-3 py-1.5 border rounded text-xs bg-white"
                    />
                  </div>
                ))}
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingStory || loading}
                onClick={() => saveSection('story', story, setSavingStory, 'Étapes culinaires sauvegardées avec succès !')}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingStory ? 'Enregistrement...' : 'Enregistrer les Étapes'}
              </button>
              <button
                type="button"
                disabled={savingStory || loading}
                onClick={() => setStory({ ...DEFAULT_STORY })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* 4. SIGNATURE CTA */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              4. Section Demande (CTA Imaginer cette expérience)
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Bouton et message pour inviter le voyageur à créer son voyage avec cette envie culinaire.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  SURTITRE (EYEBROW)
                </label>
                <input
                  type="text"
                  value={cta.eyebrow || ''}
                  onChange={(e) => setCta({ ...cta, eyebrow: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITRE PRINCIPAL
                </label>
                <input
                  type="text"
                  value={cta.title || ''}
                  onChange={(e) => setCta({ ...cta, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITRE EN ITALIQUE
                </label>
                <input
                  type="text"
                  value={cta.titleItalic || ''}
                  onChange={(e) => setCta({ ...cta, titleItalic: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TEXTE DU BOUTON
                </label>
                <input
                  type="text"
                  value={cta.btnText || ''}
                  onChange={(e) => setCta({ ...cta, btnText: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  LIEN DU BOUTON
                </label>
                <input
                  type="text"
                  value={cta.btnLink || ''}
                  onChange={(e) => setCta({ ...cta, btnLink: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  DESCRIPTION
                </label>
                <textarea
                  rows={2}
                  value={cta.desc || ''}
                  onChange={(e) => setCta({ ...cta, desc: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingCta || loading}
                onClick={() => saveSection('cta', cta, setSavingCta, 'CTA sauvegardé avec succès !')}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingCta ? 'Enregistrement...' : 'Enregistrer CTA'}
              </button>
              <button
                type="button"
                disabled={savingCta || loading}
                onClick={() => setCta({ ...DEFAULT_CTA })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* 5. WHY INDEORA (4 CARDS) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              5. Pourquoi voyager avec Indeora (4 Cartes)
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Gérez les 4 engagements fondamentaux de la marque.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  SURTITRE (EYEBROW)
                </label>
                <input
                  type="text"
                  value={why.eyebrow || ''}
                  onChange={(e) => setWhy({ ...why, eyebrow: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITRE PRINCIPAL
                </label>
                <input
                  type="text"
                  value={why.title || ''}
                  onChange={(e) => setWhy({ ...why, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITRE EN ITALIQUE
                </label>
                <input
                  type="text"
                  value={why.titleItalic || ''}
                  onChange={(e) => setWhy({ ...why, titleItalic: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  LIEN VERS L’ÉQUIPE
                </label>
                <input
                  type="text"
                  value={why.linkText || ''}
                  onChange={(e) => setWhy({ ...why, linkText: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>

            {/* 4 Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
              {why.cards &&
                why.cards.map((card, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 border rounded-lg space-y-2">
                    <span className="font-bold text-xs text-gray-500 uppercase">Carte #{idx + 1}</span>
                    <input
                      type="text"
                      placeholder="Titre"
                      value={card.title || ''}
                      onChange={(e) => {
                        const next = [...why.cards];
                        next[idx].title = e.target.value;
                        setWhy({ ...why, cards: next });
                      }}
                      className="w-full px-3 py-1.5 border rounded text-xs bg-white font-medium"
                    />
                    <textarea
                      rows={3}
                      placeholder="Description"
                      value={card.desc || ''}
                      onChange={(e) => {
                        const next = [...why.cards];
                        next[idx].desc = e.target.value;
                        setWhy({ ...why, cards: next });
                      }}
                      className="w-full px-3 py-1.5 border rounded text-xs bg-white"
                    />
                  </div>
                ))}
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingWhy || loading}
                onClick={() => saveSection('why', why, setSavingWhy, 'Section Pourquoi voyager sauvegardée avec succès !')}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingWhy ? 'Enregistrement...' : 'Enregistrer Pourquoi'}
              </button>
              <button
                type="button"
                disabled={savingWhy || loading}
                onClick={() => setWhy({ ...DEFAULT_WHY })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

