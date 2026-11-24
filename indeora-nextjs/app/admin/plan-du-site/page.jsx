'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Default Data Definitions
const DEFAULT_HERO = {
  breadcrumbHome: 'Accueil',
  breadcrumbText: 'Plan du site Indeora Voyages',
  eyebrow: 'PLAN DU SITE',
  title: 'Tous les chemins\nvers votre voyage.',
  desc: 'Destinations, itinéraires, inspirations et conseils : retrouvez chaque page Indeora.',
  image: '',
  imageAlt: 'Plan du site Indeora'
};

const DEFAULT_LINKS = [
  { label: 'Votre agence locale', url: '/a-propos' },
  { label: 'Baisakhi, le Punjab en fête — voyage autour des festivals en Inde', url: '/baisakhi' },
  { label: 'Bodhgaya, au temps du Bouddha — voyage autour des festivals en Inde', url: '/buddha-purnima' },
  { label: 'Ahmedabad, le ciel en fête — voyage autour des festivals en Inde', url: '/cerfs-volants' },
  { label: 'Conditions de voyage', url: '/conditions-de-voyage' },
  { label: 'Conseils pratiques', url: '/conseils-pratiques' },
  { label: 'Créer mon voyage', url: '/creer-mon-voyage' },
  { label: 'Le désert se met à chanter — voyage autour des festivals en Inde', url: '/desert-festival' },
  { label: 'Destinations en Inde — Rajasthan, Kerala, Ladakh et Gange', url: '/destinations' },
  { label: 'Diwali, une Inde de lumière — voyage autour des festivals en Inde', url: '/diwali' },
  { label: 'Kolkata, l’énergie de Durga Puja — voyage autour des festivals en Inde', url: '/durga-puja' },
  { label: 'L’Esprit Indeora', url: '/esprit-indeora' },
  { label: 'Expériences en Inde — rencontres, saveurs et nature', url: '/experiences' },
  { label: 'Questions fréquentes', url: '/faq' },
  { label: 'Du Gange au Bengale — voyage sur mesure en Inde', url: '/gange-bengale' },
  { label: 'Voyage Rishikesh · Varanasi · Bengale — circuit privé sur mesure', url: '/gange-spiritualite' },
  { label: 'Hôtels de charme en Inde', url: '/hebergements-charme' },
  { label: 'Voyage Ladakh · Himalaya — circuit privé sur mesure', url: '/himalaya-ladakh' },
  { label: 'Holi, le printemps en couleurs — voyage autour des festivals en Inde', url: '/holi' },
  { label: 'Voyage Forteresses, villes peintes et routes du désert. — circuit privé sur mesure', url: '/inde-du-nord' },
  { label: 'Voyage Tamil Nadu · Kerala · Karnataka — circuit privé sur mesure', url: '/inde-du-sud' },
  { label: 'Indeora Voyages · Votre passage vers l’Inde', url: '/' },
  { label: 'Festivals en Inde — inspirations de voyage', url: '/inspirations' },
  { label: 'Le Karnataka, terres de royaumes — voyage sur mesure en Inde', url: '/karnataka' },
  { label: 'Le Kerala, prendre soin autrement — voyage sur mesure en Inde', url: '/kerala-bien-etre' },
  { label: 'Le Ladakh, l’essentiel — voyage sur mesure en Inde', url: '/ladakh-essentiel' },
  { label: 'Vers le Ladakh, par la route — voyage sur mesure en Inde', url: '/ladakh-route' },
  { label: 'Onam, le Kerala en partage — voyage autour des festivals en Inde', url: '/onam' },
  { label: 'Les parfums du Sud.', url: '/parfums-du-sud' },
  { label: 'Votre premier voyage en Inde', url: '/premier-voyage-inde' },
  { label: 'Pushkar, le Rajasthan se rassemble — voyage autour des festivals en Inde', url: '/pushkar' },
  { label: 'Quand partir en Inde ?', url: '/quand-partir-inde' },
  { label: 'Le Rajasthan, à hauteur de village — voyage sur mesure en Inde', url: '/rajasthan-rural' },
  { label: 'De palais en villages.', url: '/rajasthan' },
  { label: 'Rencontres avec les artisans en Inde', url: '/rencontres-artisans' },
  { label: 'Safaris et voyages nature en Inde', url: '/safaris-inde' },
  { label: 'Cuisine et découvertes en Inde', url: '/saveurs-inde' },
  { label: 'Aux sources du Gange — voyage sur mesure en Inde', url: '/sources-gange' },
  { label: 'Sur les pas du Bouddha — voyage sur mesure en Inde', url: '/sur-les-pas-bouddha' },
  { label: 'Le Taj Mahal & les tigres.', url: '/triangle-or-tigres' },
  { label: 'Voyage en Inde avec chauffeur privé', url: '/voyage-chauffeur' },
  { label: 'Voyager en Inde en famille', url: '/voyage-famille-inde' },
  { label: 'Voyage sur mesure en Inde — agence locale francophone', url: '/voyage-sur-mesure' },
  { label: 'Nos voyages', url: '/voyages' },
  { label: 'Yoga & Ayurveda', url: '/yoga-ayurveda' },
  { label: 'Le yoga au bord du Gange — voyage autour des festivals en Inde', url: '/yoga-day' }
];

const DEFAULT_WHY = {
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

// THEMES
const DEFAULT_HERO_THEME = {
  section: { backgroundColor: '', borderRadius: '0px', margin: '0px', width: '100%', padding: '40px 0', border: '0px', height: '' },
  image: { width: '100%', margin: '0px', height: '100%', padding: '0px', objectFit: 'cover', objectPosition: 'center' },
  eyebrow: { color: '#8e542f', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.5px', lineHeight: '1.6', margin: '0 0 15px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '42px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.15', margin: '0 0 20px', padding: '0px' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_LINKS_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '40px 7%', border: '0px', borderRadius: '0px', width: '100%' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0 40px' },
  link: { color: '#123f35', fontSize: '16px', fontWeight: '400', padding: '16px 0', borderBottom: '1px solid #d8d5c9', textDecoration: 'none' }
};

const DEFAULT_WHY_THEME = {
  section: { backgroundColor: '#f0eee7', margin: '0px', padding: '48px 22px', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '0px' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 15px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.16', margin: '0px', padding: '0px' },
  link: { color: '#99533f', backgroundColor: '', fontSize: '13px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '1px', lineHeight: '1.6', margin: '0px', padding: '0px' },
  article: { backgroundColor: '#302e29', margin: '0px', padding: '25px 22px 28px', border: '1px solid #5e594f', borderRadius: '18px' },
  boxTitle: { color: '#fffaf0', backgroundColor: '', fontSize: '26px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.25', margin: '17px 0 18px', padding: '0px' },
  boxDesc: { color: '#e2ded6', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.9', margin: '0px', padding: '0px' }
};

function ThemeControls({ title, value, onChange }) {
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
    objectPosition: 'Object Position',
    borderBottom: 'Border Bottom'
  };

  const choices = {
    textAlign: ['left', 'center', 'right', 'justify'],
    textTransform: ['none', 'uppercase', 'lowercase', 'capitalize'],
    objectFit: ['cover', 'contain', 'fill', 'none', 'scale-down']
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h5 className="font-medium text-gray-700 mb-4">{title}</h5>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.keys(value || {}).map((field) => (
          <label key={field} className="block">
            <span className="block text-xs text-gray-500 mb-1">{labels[field] || field}</span>
            {choices[field] ? (
              <select
                value={value[field] ?? ''}
                onChange={(e) => onChange(field, e.target.value)}
                className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm bg-white"
              >
                <option value="">Default</option>
                {choices[field].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={value[field] ?? ''}
                onChange={(e) => onChange(field, e.target.value)}
                placeholder="Default"
                className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm bg-white"
              />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function PlanDuSiteAdminPage() {
  const [heroData, setHeroData] = useState(DEFAULT_HERO);
  const [heroTheme, setHeroTheme] = useState(DEFAULT_HERO_THEME);
  const [savingHero, setSavingHero] = useState(false);
  const [savingHeroTheme, setSavingHeroTheme] = useState(false);

  const [linksData, setLinksData] = useState(DEFAULT_LINKS);
  const [linksTheme, setLinksTheme] = useState(DEFAULT_LINKS_THEME);
  const [savingLinks, setSavingLinks] = useState(false);
  const [savingLinksTheme, setSavingLinksTheme] = useState(false);

  const [whyData, setWhyData] = useState(DEFAULT_WHY);
  const [whyTheme, setWhyTheme] = useState(DEFAULT_WHY_THEME);
  const [savingWhy, setSavingWhy] = useState(false);
  const [savingWhyTheme, setSavingWhyTheme] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleImageUpload = async (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    formData.append('file', file);
    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        const data = await res.json();
        const url = data.url || data.data?.url;
        if (url) {
          callback(url);
        } else {
          alert('Échec de récupération de l’URL.');
        }
      } else {
        alert('Échec de téléchargement de l’image.');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur lors du téléchargement.');
    } finally {
      e.target.value = '';
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const results = await Promise.all([
        fetch('/api/admin/plan-du-site/hero').then(r => r.json()).catch(() => null),
        fetch('/api/admin/plan-du-site/hero-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/plan-du-site/links').then(r => r.json()).catch(() => null),
        fetch('/api/admin/plan-du-site/links-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/plan-du-site/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/plan-du-site/why-theme').then(r => r.json()).catch(() => null)
      ]);

      const [hero, heroTh, links, linksTh, why, whyTh] = results;

      if (hero?.data) setHeroData({ ...DEFAULT_HERO, ...hero.data });
      if (heroTh?.data) setHeroTheme(heroTh.data);

      if (links?.data && Array.isArray(links.data) && links.data.length > 0) {
        setLinksData(links.data);
      }
      if (linksTh?.data) setLinksTheme(linksTh.data);

      if (why?.data) {
        if (why.data.cards) {
          setWhyData({
            eyebrow: why.data.eyebrow || DEFAULT_WHY.eyebrow,
            title_start: why.data.titleStart || why.data.title_start || DEFAULT_WHY.title_start,
            title_em: why.data.titleItalic || why.data.title_em || DEFAULT_WHY.title_em,
            linkText: why.data.linkText || DEFAULT_WHY.linkText,
            linkUrl: why.data.linkUrl || DEFAULT_WHY.linkUrl,
            box1_title: why.data.cards[0]?.title || DEFAULT_WHY.box1_title,
            box1_desc: why.data.cards[0]?.desc || DEFAULT_WHY.box1_desc,
            box1_image: why.data.cards[0]?.image || '',
            box2_title: why.data.cards[1]?.title || DEFAULT_WHY.box2_title,
            box2_desc: why.data.cards[1]?.desc || DEFAULT_WHY.box2_desc,
            box2_image: why.data.cards[1]?.image || '',
            box3_title: why.data.cards[2]?.title || DEFAULT_WHY.box3_title,
            box3_desc: why.data.cards[2]?.desc || DEFAULT_WHY.box3_desc,
            box3_image: why.data.cards[2]?.image || '',
            box4_title: why.data.cards[3]?.title || DEFAULT_WHY.box4_title,
            box4_desc: why.data.cards[3]?.desc || DEFAULT_WHY.box4_desc,
            box4_image: why.data.cards[3]?.image || ''
          });
        } else {
          setWhyData({ ...DEFAULT_WHY, ...why.data });
        }
      }
      if (whyTh?.data) setWhyTheme(whyTh.data);
    } catch (error) {
      console.error('Error fetching plan-du-site settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveSection = async (endpoint, data, setSaving) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/plan-du-site/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (error) {
      console.error(`Error saving ${endpoint}:`, error);
    } finally {
      setSaving(false);
    }
  };

  const resetSection = async (endpoint, defaultVal, setVal, setSaving) => {
    if (!confirm('Voulez-vous vraiment réinitialiser cette section aux valeurs par défaut ?')) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/plan-du-site/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(defaultVal)
      });
      if (res.ok) {
        setVal(defaultVal);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (error) {
      console.error(`Error resetting ${endpoint}:`, error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Chargement des données...</div>;
  }

  return (
    <div className="p-8 h-full overflow-y-auto w-full">
      {/* Header Breadcrumb & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b border-gray-200 gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Link href="/admin" className="hover:text-blue-600 transition">Admin</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Plan du site</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 font-serif">Plan du site — Page Management</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez le contenu éditorial, les liens de l&apos;annuaire et les styles de /plan-du-site.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/plan-du-site"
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

      {saveSuccess && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-sm flex items-center gap-2">
          <span className="font-bold">✓</span> Les modifications ont été enregistrées avec succès et sont actives sur <code>/plan-du-site</code> !
        </div>
      )}

      <div className="space-y-12">
        {/* ======================================================== */}
        {/* 1. HERO SECTION */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 font-serif">1. Hero Section (Ouverture)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sur-titre (Eyebrow)</label>
              <input
                type="text"
                value={heroData.eyebrow || ''}
                onChange={e => setHeroData({ ...heroData, eyebrow: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image (Upload / URL - Optionnelle pour Hero Full Width)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, (url) => setHeroData({ ...heroData, image: url }))}
                className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs bg-white cursor-pointer file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 mb-2"
              />
              <input
                type="text"
                value={heroData.image || ''}
                placeholder="/uploads/... ou https://..."
                onChange={e => setHeroData({ ...heroData, image: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {heroData.image && (
                <div className="mt-2">
                  <img
                    src={heroData.image}
                    alt={heroData.imageAlt || 'Hero preview'}
                    className="h-24 w-40 object-cover rounded border border-gray-200 shadow-sm"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
              )}
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre principal</label>
              <textarea
                rows={2}
                value={heroData.title || ''}
                onChange={e => setHeroData({ ...heroData, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                rows={2}
                value={heroData.desc || ''}
                onChange={e => setHeroData({ ...heroData, desc: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
          <div className="flex gap-4 pt-4 border-t mb-8">
            <button
              onClick={() => saveSection('hero', heroData, setSavingHero)}
              disabled={savingHero}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingHero ? 'Enregistrement...' : 'Enregistrer Hero Content'}
            </button>
            <button
              onClick={() => resetSection('hero', DEFAULT_HERO, setHeroData, setSavingHero)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Hero Content
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4 font-serif">Hero Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_HERO_THEME).map(elem => (
              <ThemeControls
                key={elem}
                title={`Hero ${elem}`}
                value={{ ...DEFAULT_HERO_THEME[elem], ...(heroTheme[elem] || {}) }}
                onChange={(f, v) => setHeroTheme({ ...heroTheme, [elem]: { ...(heroTheme[elem] || {}), [f]: v } })}
              />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button
              onClick={() => saveSection('hero-theme', heroTheme, setSavingHeroTheme)}
              disabled={savingHeroTheme}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingHeroTheme ? 'Enregistrement...' : 'Enregistrer Hero Theme'}
            </button>
            <button
              onClick={() => resetSection('hero-theme', DEFAULT_HERO_THEME, setHeroTheme, setSavingHeroTheme)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Hero Theme
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 2. SITEMAP DIRECTORY LINKS */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 font-serif">2. Liens du Plan du Site ({linksData.length})</h2>
            <button
              type="button"
              onClick={() => setLinksData([...linksData, { label: 'Nouvelle page', url: '/nouvelle-page' }])}
              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold"
            >
              + Ajouter un lien
            </button>
          </div>

          <div className="space-y-3 mb-6 max-h-[500px] overflow-y-auto pr-2">
            {linksData.map((item, idx) => (
              <div key={idx} className="flex gap-3 items-center p-2.5 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-xs font-mono text-gray-400 w-6">#{idx + 1}</span>
                <input
                  type="text"
                  value={item.label || item.text || ''}
                  onChange={e => {
                    const updated = [...linksData];
                    updated[idx] = { ...updated[idx], label: e.target.value, text: e.target.value };
                    setLinksData(updated);
                  }}
                  placeholder="Libellé du lien"
                  className="w-1/2 px-3 py-1.5 border rounded text-sm bg-white"
                />
                <input
                  type="text"
                  value={item.url || item.href || ''}
                  onChange={e => {
                    const updated = [...linksData];
                    updated[idx] = { ...updated[idx], url: e.target.value, href: e.target.value };
                    setLinksData(updated);
                  }}
                  placeholder="/url"
                  className="w-1/2 px-3 py-1.5 border rounded text-sm bg-white font-mono text-xs"
                />
                {linksData.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setLinksData(linksData.filter((_, i) => i !== idx))}
                    className="text-xs text-red-600 hover:underline px-2"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-4 border-t mb-8">
            <button
              onClick={() => saveSection('links', linksData, setSavingLinks)}
              disabled={savingLinks}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingLinks ? 'Enregistrement...' : 'Enregistrer Liens'}
            </button>
            <button
              onClick={() => resetSection('links', DEFAULT_LINKS, setLinksData, setSavingLinks)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Liens
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4 font-serif">Sitemap Directory Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_LINKS_THEME).map(elem => (
              <ThemeControls
                key={elem}
                title={`Links ${elem}`}
                value={{ ...DEFAULT_LINKS_THEME[elem], ...(linksTheme[elem] || {}) }}
                onChange={(f, v) => setLinksTheme({ ...linksTheme, [elem]: { ...(linksTheme[elem] || {}), [f]: v } })}
              />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button
              onClick={() => saveSection('links-theme', linksTheme, setSavingLinksTheme)}
              disabled={savingLinksTheme}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingLinksTheme ? 'Enregistrement...' : 'Enregistrer Links Theme'}
            </button>
            <button
              onClick={() => resetSection('links-theme', DEFAULT_LINKS_THEME, setLinksTheme, setSavingLinksTheme)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Links Theme
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 3. WHY INDEORA SECTION */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 font-serif">3. Why Indeora Section (4 Cartes)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sur-titre</label>
              <input
                type="text"
                value={whyData.eyebrow || ''}
                onChange={e => setWhyData({ ...whyData, eyebrow: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Texte du lien</label>
              <input
                type="text"
                value={whyData.linkText || ''}
                onChange={e => setWhyData({ ...whyData, linkText: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre (début)</label>
              <input
                type="text"
                value={whyData.title_start || ''}
                onChange={e => setWhyData({ ...whyData, title_start: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre italique (em)</label>
              <input
                type="text"
                value={whyData.title_em || ''}
                onChange={e => setWhyData({ ...whyData, title_em: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {[1, 2, 3, 4].map(num => (
              <div key={num} className="p-3 bg-gray-50 rounded border space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-600 uppercase">Carte #{num}</span>
                </div>
                <input
                  type="text"
                  value={whyData[`box${num}_title`] || ''}
                  onChange={e => setWhyData({ ...whyData, [`box${num}_title`]: e.target.value })}
                  placeholder={`Box ${num} Title`}
                  className="w-full px-3 py-1.5 border rounded text-sm font-medium bg-white"
                />
                <textarea
                  rows={2}
                  value={whyData[`box${num}_desc`] || ''}
                  onChange={e => setWhyData({ ...whyData, [`box${num}_desc`]: e.target.value })}
                  placeholder={`Box ${num} Description`}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Image de la carte</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleImageUpload(e, (url) => setWhyData({ ...whyData, [`box${num}_image`]: url }))
                    }
                    className="w-full px-2.5 py-1 border border-gray-300 rounded text-xs bg-white cursor-pointer file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 mb-1"
                  />
                  <input
                    type="text"
                    value={whyData[`box${num}_image`] || ''}
                    placeholder="/uploads/... ou https://..."
                    onChange={e => setWhyData({ ...whyData, [`box${num}_image`]: e.target.value })}
                    className="w-full px-3 py-1 border rounded bg-white text-xs"
                  />
                  {whyData[`box${num}_image`] && (
                    <div className="mt-1 flex items-center gap-2">
                      <img
                        src={whyData[`box${num}_image`]}
                        alt={`Box ${num}`}
                        className="h-10 w-10 object-cover rounded-full border border-gray-200 shadow-sm"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                      <button
                        type="button"
                        onClick={() => setWhyData({ ...whyData, [`box${num}_image`]: '' })}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Retirer l&apos;image
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-4 border-t mb-8">
            <button
              onClick={() => saveSection('why', whyData, setSavingWhy)}
              disabled={savingWhy}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingWhy ? 'Enregistrement...' : 'Enregistrer Why Content'}
            </button>
            <button
              onClick={() => resetSection('why', DEFAULT_WHY, setWhyData, setSavingWhy)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Why Content
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4 font-serif">Why Section Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_WHY_THEME).map(elem => (
              <ThemeControls
                key={elem}
                title={`Why ${elem}`}
                value={{ ...DEFAULT_WHY_THEME[elem], ...(whyTheme[elem] || {}) }}
                onChange={(f, v) => setWhyTheme({ ...whyTheme, [elem]: { ...(whyTheme[elem] || {}), [f]: v } })}
              />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button
              onClick={() => saveSection('why-theme', whyTheme, setSavingWhyTheme)}
              disabled={savingWhyTheme}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingWhyTheme ? 'Enregistrement...' : 'Enregistrer Why Theme'}
            </button>
            <button
              onClick={() => resetSection('why-theme', DEFAULT_WHY_THEME, setWhyTheme, setSavingWhyTheme)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Why Theme
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

