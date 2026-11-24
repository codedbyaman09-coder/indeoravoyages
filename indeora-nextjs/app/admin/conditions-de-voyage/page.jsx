'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Default Data Definitions
const DEFAULT_OPENING = {
  eyebrow: 'LA PRÉPARATION DE VOTRE VOYAGE',
  title: 'Un projet clair.\nDes détails partagés.',
  titleItalic: 'Des détails partagés.',
  desc: 'Cette page présente le déroulement de la réservation. Les conditions contractuelles propres à votre voyage vous seront communiquées avec votre proposition.',
  image: '',
  imageAlt: 'Conditions de voyage Indeora'
};

const DEFAULT_NAV = [
  { label: '01 · Votre proposition.', url: '#lecture-1' },
  { label: '02 · Avant confirmation.', url: '#lecture-2' },
  { label: '03 · Les documents du voyage.', url: '#lecture-3' },
  { label: 'Une question sur votre dossier ?', url: '#lecture-4' }
];

const DEFAULT_CHAPTERS = [
  {
    id: 'lecture-1',
    number: '01',
    title: '01 · Votre proposition.',
    p1: 'Nous préparons un programme et un devis sur la base de vos dates, du nombre de voyageurs et des prestations souhaitées. La proposition précise les inclusions, les exclusions et les disponibilités à confirmer.',
    p2: 'Un itinéraire affiché sur le site ne constitue pas une réservation ni une garantie de disponibilité.',
    image: '',
    imageAlt: ''
  },
  {
    id: 'lecture-2',
    number: '02',
    title: '02 · Avant confirmation.',
    p1: 'Vérifiez les noms des voyageurs, les dates, les horaires, les chambres, les repas et les prestations. Partagez vos questions et vos besoins avant de valider.',
    p2: 'Les modalités de paiement, de modification et d’annulation applicables doivent être précisées dans les documents de votre réservation. Demandez ces informations avant tout engagement.',
    image: '',
    imageAlt: ''
  },
  {
    id: 'lecture-3',
    number: '03',
    title: '03 · Les documents du voyage.',
    p1: 'Le programme confirmé, les informations pratiques et les coordonnées utiles vous sont transmis selon l’organisation du séjour. Les passeports, visas et assurances restent à vérifier pour chaque voyageur.',
    p2: 'En cas de changement de vol ou de besoin particulier, prévenez l’équipe afin d’étudier les adaptations possibles.',
    image: '',
    imageAlt: ''
  }
];

const DEFAULT_CTA = {
  id: 'lecture-4',
  title: 'Une question sur votre dossier ?',
  desc: 'Pour obtenir les conditions de vente et les modalités applicables à votre projet, écrivez à l’équipe en précisant votre voyage.',
  btnText: 'DEMANDER LES DOCUMENTS',
  btnUrl: 'mailto:bonjour@indeoravoyages.com?subject=Conditions%20de%20vente%20de%20mon%20voyage',
  image: '',
  imageAlt: ''
};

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

// THEMES (Matching user style with ThemeControls)
const DEFAULT_OPENING_THEME = {
  section: { backgroundColor: '', borderRadius: '0px', margin: '0px', width: '100%', padding: '40px 0', border: '0px', height: '' },
  eyebrow: { color: '#8e542f', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.5px', lineHeight: '1.6', margin: '0 0 15px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '42px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.15', margin: '0 0 20px', padding: '0px' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_NAV_THEME = {
  nav: { backgroundColor: '#f0eee7', margin: '0px', padding: '16px 22px', border: '1px solid #d8d5c9', borderRadius: '0px', width: '100%', height: '', gap: '20px' },
  link: { color: '#123f35', backgroundColor: '', fontSize: '13px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.5', margin: '0px', padding: '8px 0' }
};

const DEFAULT_CHAPTERS_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '35px 22px', border: '1px solid #e5e7eb', borderRadius: '0px', width: '100%', height: '', gap: '20px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '31px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 15px', padding: '0px' },
  text: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 14px', padding: '0px' }
};

const DEFAULT_CTA_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '35px 22px', border: '1px solid #e5e7eb', borderRadius: '0px', width: '100%', height: '', gap: '20px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '31px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 15px', padding: '0px' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  button: { backgroundColor: '#c59b27', color: '#ffffff', fontSize: '13px', fontWeight: '600', padding: '12px 24px', borderRadius: '4px' }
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

export default function ConditionsDeVoyageAdminPage() {
  const [openingData, setOpeningData] = useState(DEFAULT_OPENING);
  const [openingTheme, setOpeningTheme] = useState(DEFAULT_OPENING_THEME);
  const [savingOpening, setSavingOpening] = useState(false);
  const [savingOpeningTheme, setSavingOpeningTheme] = useState(false);

  const [navData, setNavData] = useState(DEFAULT_NAV);
  const [navTheme, setNavTheme] = useState(DEFAULT_NAV_THEME);
  const [savingNav, setSavingNav] = useState(false);
  const [savingNavTheme, setSavingNavTheme] = useState(false);

  const [chaptersData, setChaptersData] = useState(DEFAULT_CHAPTERS);
  const [chaptersTheme, setChaptersTheme] = useState(DEFAULT_CHAPTERS_THEME);
  const [savingChapters, setSavingChapters] = useState(false);
  const [savingChaptersTheme, setSavingChaptersTheme] = useState(false);

  const [ctaData, setCtaData] = useState(DEFAULT_CTA);
  const [ctaTheme, setCtaTheme] = useState(DEFAULT_CTA_THEME);
  const [savingCta, setSavingCta] = useState(false);
  const [savingCtaTheme, setSavingCtaTheme] = useState(false);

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
        fetch('/api/admin/conditions-de-voyage/opening').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conditions-de-voyage/opening-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conditions-de-voyage/nav').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conditions-de-voyage/nav-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conditions-de-voyage/chapters').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conditions-de-voyage/chapters-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conditions-de-voyage/cta').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conditions-de-voyage/cta-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conditions-de-voyage/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conditions-de-voyage/why-theme').then(r => r.json()).catch(() => null)
      ]);

      const [opening, openingTh, nav, navTh, chapters, chaptersTh, cta, ctaTh, why, whyTh] = results;

      if (opening?.data) setOpeningData({ ...DEFAULT_OPENING, ...opening.data });
      if (openingTh?.data) setOpeningTheme(openingTh.data);

      if (nav?.data) {
        if (Array.isArray(nav.data)) setNavData(nav.data);
        else if (nav.data.links) setNavData(nav.data.links);
      }
      if (navTh?.data) setNavTheme(navTh.data);

      if (chapters?.data && Array.isArray(chapters.data) && chapters.data.length > 0) {
        setChaptersData(chapters.data);
      }
      if (chaptersTh?.data) setChaptersTheme(chaptersTh.data);

      if (cta?.data) setCtaData({ ...DEFAULT_CTA, ...cta.data });
      if (ctaTh?.data) setCtaTheme(ctaTh.data);

      if (why?.data) {
        if (why.data.cards) {
          // Convert array of cards if necessary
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
      console.error('Error fetching conditions-de-voyage settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveSection = async (endpoint, data, setSaving) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/conditions-de-voyage/${endpoint}`, {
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
      const res = await fetch(`/api/admin/conditions-de-voyage/${endpoint}`, {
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
            <span className="text-gray-900 font-medium">Conditions de Voyage</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 font-serif">Conditions de Voyage — Page Management</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez le contenu éditorial, les repères et les chapitres de la page /conditions-de-voyage.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/conditions-de-voyage"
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
          <span className="font-bold">✓</span> Les modifications ont été enregistrées avec succès et sont actives sur <code>/conditions-de-voyage</code> !
        </div>
      )}

      <div className="space-y-12">
        {/* ======================================================== */}
        {/* 1. HERO / OPENING SECTION */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 font-serif">1. Hero Section (Ouverture)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sur-titre (Eyebrow)</label>
              <input
                type="text"
                value={openingData.eyebrow || ''}
                onChange={e => setOpeningData({ ...openingData, eyebrow: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image (Upload / URL)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, (url) => setOpeningData({ ...openingData, image: url }))}
                className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs bg-white cursor-pointer file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 mb-2"
              />
              <input
                type="text"
                value={openingData.image || ''}
                placeholder="/uploads/... ou https://..."
                onChange={e => setOpeningData({ ...openingData, image: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {openingData.image && (
                <div className="mt-2">
                  <img
                    src={openingData.image}
                    alt={openingData.imageAlt || 'Hero preview'}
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
                value={openingData.title || ''}
                onChange={e => setOpeningData({ ...openingData, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                rows={2}
                value={openingData.desc || ''}
                onChange={e => setOpeningData({ ...openingData, desc: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
          <div className="flex gap-4 pt-4 border-t mb-8">
            <button
              onClick={() => saveSection('opening', openingData, setSavingOpening)}
              disabled={savingOpening}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingOpening ? 'Enregistrement...' : 'Enregistrer Hero Content'}
            </button>
            <button
              onClick={() => resetSection('opening', DEFAULT_OPENING, setOpeningData, setSavingOpening)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Hero Content
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4 font-serif">Hero Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_OPENING_THEME).map(elem => (
              <ThemeControls
                key={elem}
                title={`Hero ${elem}`}
                value={{ ...DEFAULT_OPENING_THEME[elem], ...(openingTheme[elem] || {}) }}
                onChange={(f, v) => setOpeningTheme({ ...openingTheme, [elem]: { ...(openingTheme[elem] || {}), [f]: v } })}
              />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button
              onClick={() => saveSection('opening-theme', openingTheme, setSavingOpeningTheme)}
              disabled={savingOpeningTheme}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingOpeningTheme ? 'Enregistrement...' : 'Enregistrer Hero Theme'}
            </button>
            <button
              onClick={() => resetSection('opening-theme', DEFAULT_OPENING_THEME, setOpeningTheme, setSavingOpeningTheme)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Hero Theme
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 2. NAVIGATION TABS (SOMMAIRE) SECTION */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 font-serif">2. Onglets de Navigation (Reading Index)</h2>
          <div className="space-y-4 mb-6">
            {navData.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-center">
                <input
                  type="text"
                  value={item.label || item.text || ''}
                  onChange={e => {
                    const updated = [...navData];
                    updated[idx] = { ...updated[idx], label: e.target.value, text: e.target.value };
                    setNavData(updated);
                  }}
                  placeholder="Label"
                  className="w-1/2 px-3 py-2 border rounded-lg text-sm"
                />
                <input
                  type="text"
                  value={item.url || item.href || ''}
                  onChange={e => {
                    const updated = [...navData];
                    updated[idx] = { ...updated[idx], url: e.target.value, href: e.target.value };
                    setNavData(updated);
                  }}
                  placeholder="#id"
                  className="w-1/2 px-3 py-2 border rounded-lg text-sm"
                />
              </div>
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t mb-8">
            <button
              onClick={() => saveSection('nav', navData, setSavingNav)}
              disabled={savingNav}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingNav ? 'Enregistrement...' : 'Enregistrer Navigation'}
            </button>
            <button
              onClick={() => resetSection('nav', DEFAULT_NAV, setNavData, setSavingNav)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Navigation
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4 font-serif">Navigation Tabs Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_NAV_THEME).map(elem => (
              <ThemeControls
                key={elem}
                title={`Nav ${elem}`}
                value={{ ...DEFAULT_NAV_THEME[elem], ...(navTheme[elem] || {}) }}
                onChange={(f, v) => setNavTheme({ ...navTheme, [elem]: { ...(navTheme[elem] || {}), [f]: v } })}
              />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button
              onClick={() => saveSection('nav-theme', navTheme, setSavingNavTheme)}
              disabled={savingNavTheme}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingNavTheme ? 'Enregistrement...' : 'Enregistrer Navigation Theme'}
            </button>
            <button
              onClick={() => resetSection('nav-theme', DEFAULT_NAV_THEME, setNavTheme, setSavingNavTheme)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Navigation Theme
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 3. LES 3 CHAPITRES CONTRACTUELS */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 font-serif">3. Les Chapitres Contractuels</h2>
          <div className="space-y-8 mb-6">
            {chaptersData.map((chapter, cIdx) => (
              <div key={chapter.id || cIdx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Titre du chapitre</label>
                    <input
                      type="text"
                      value={chapter.title || ''}
                      onChange={e => {
                        const updated = [...chaptersData];
                        updated[cIdx].title = e.target.value;
                        setChaptersData(updated);
                      }}
                      className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Image (Upload / URL)</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageUpload(e, (url) => {
                          const updated = [...chaptersData];
                          updated[cIdx].image = url;
                          setChaptersData(updated);
                        })
                      }
                      className="w-full px-2.5 py-1 border border-gray-300 rounded text-xs bg-white cursor-pointer file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 mb-1"
                    />
                    <input
                      type="text"
                      value={chapter.image || ''}
                      placeholder="/uploads/... ou https://..."
                      onChange={e => {
                        const updated = [...chaptersData];
                        updated[cIdx].image = e.target.value;
                        setChaptersData(updated);
                      }}
                      className="w-full px-3 py-1 border rounded bg-white text-xs"
                    />
                    {chapter.image && (
                      <div className="mt-2">
                        <img
                          src={chapter.image}
                          alt={chapter.title}
                          className="h-20 w-32 object-cover rounded border border-gray-200 shadow-sm"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Paragraphe 1</label>
                  <textarea
                    rows={2}
                    value={chapter.p1 || ''}
                    onChange={e => {
                      const updated = [...chaptersData];
                      updated[cIdx].p1 = e.target.value;
                      setChaptersData(updated);
                    }}
                    className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Paragraphe 2</label>
                  <textarea
                    rows={2}
                    value={chapter.p2 || ''}
                    onChange={e => {
                      const updated = [...chaptersData];
                      updated[cIdx].p2 = e.target.value;
                      setChaptersData(updated);
                    }}
                    className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t mb-8">
            <button
              onClick={() => saveSection('chapters', chaptersData, setSavingChapters)}
              disabled={savingChapters}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingChapters ? 'Enregistrement...' : 'Enregistrer Chapitres'}
            </button>
            <button
              onClick={() => resetSection('chapters', DEFAULT_CHAPTERS, setChaptersData, setSavingChapters)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Chapitres
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4 font-serif">Chapters Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_CHAPTERS_THEME).map(elem => (
              <ThemeControls
                key={elem}
                title={`Chapters ${elem}`}
                value={{ ...DEFAULT_CHAPTERS_THEME[elem], ...(chaptersTheme[elem] || {}) }}
                onChange={(f, v) => setChaptersTheme({ ...chaptersTheme, [elem]: { ...(chaptersTheme[elem] || {}), [f]: v } })}
              />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button
              onClick={() => saveSection('chapters-theme', chaptersTheme, setSavingChaptersTheme)}
              disabled={savingChaptersTheme}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingChaptersTheme ? 'Enregistrement...' : 'Enregistrer Chapters Theme'}
            </button>
            <button
              onClick={() => resetSection('chapters-theme', DEFAULT_CHAPTERS_THEME, setChaptersTheme, setSavingChaptersTheme)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Chapters Theme
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 4. CTA SECTION */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 font-serif">4. Section Demande & Questions (CTA)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre de la section</label>
              <input
                type="text"
                value={ctaData.title || ''}
                onChange={e => setCtaData({ ...ctaData, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image (Upload / URL)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, (url) => setCtaData({ ...ctaData, image: url }))}
                className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs bg-white cursor-pointer file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 mb-2"
              />
              <input
                type="text"
                value={ctaData.image || ''}
                placeholder="/uploads/... ou https://..."
                onChange={e => setCtaData({ ...ctaData, image: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {ctaData.image && (
                <div className="mt-2">
                  <img
                    src={ctaData.image}
                    alt={ctaData.title}
                    className="h-24 w-40 object-cover rounded border border-gray-200 shadow-sm"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
              )}
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description explicative</label>
              <textarea
                rows={2}
                value={ctaData.desc || ''}
                onChange={e => setCtaData({ ...ctaData, desc: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Libellé Bouton</label>
              <input
                type="text"
                value={ctaData.btnText || ''}
                onChange={e => setCtaData({ ...ctaData, btnText: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lien Bouton (Mailto / URL)</label>
              <input
                type="text"
                value={ctaData.btnUrl || ''}
                onChange={e => setCtaData({ ...ctaData, btnUrl: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
          <div className="flex gap-4 pt-4 border-t mb-8">
            <button
              onClick={() => saveSection('cta', ctaData, setSavingCta)}
              disabled={savingCta}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingCta ? 'Enregistrement...' : 'Enregistrer CTA Content'}
            </button>
            <button
              onClick={() => resetSection('cta', DEFAULT_CTA, setCtaData, setSavingCta)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser CTA Content
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4 font-serif">CTA Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_CTA_THEME).map(elem => (
              <ThemeControls
                key={elem}
                title={`CTA ${elem}`}
                value={{ ...DEFAULT_CTA_THEME[elem], ...(ctaTheme[elem] || {}) }}
                onChange={(f, v) => setCtaTheme({ ...ctaTheme, [elem]: { ...(ctaTheme[elem] || {}), [f]: v } })}
              />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button
              onClick={() => saveSection('cta-theme', ctaTheme, setSavingCtaTheme)}
              disabled={savingCtaTheme}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingCtaTheme ? 'Enregistrement...' : 'Enregistrer CTA Theme'}
            </button>
            <button
              onClick={() => resetSection('cta-theme', DEFAULT_CTA_THEME, setCtaTheme, setSavingCtaTheme)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser CTA Theme
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 5. WHY INDEORA SECTION */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 font-serif">5. Why Indeora Section (4 Cartes)</h2>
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
