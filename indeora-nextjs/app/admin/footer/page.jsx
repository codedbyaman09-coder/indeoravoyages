'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Component for Granular Typography & Theme Controls (identical to reference photo 1)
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
                  value={value[field] && value[field].startsWith('#') ? value[field] : '#302e29'}
                  onChange={(e) => onChange(field, e.target.value)}
                  className="w-8 h-8 rounded border border-gray-300 p-0.5 cursor-pointer bg-white"
                />
                <input
                  type="text"
                  value={value[field] || ''}
                  onChange={(e) => onChange(field, e.target.value)}
                  placeholder="#302e29 or transparent"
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
              >
              </input>
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

// Default Data Definitions
const DEFAULT_MAIN = {
  title: "Votre passage vers l'Inde",
  description: "Voyages sur mesure en Inde,\nimaginés par une équipe locale\nfrancophone.",
  logo: "/indeora-logo.png",
  logo_alt: "Indeora Voyages · Voyage autrement",
  logo_link: "/",
  socials: [
    {
      name: "Facebook",
      icon: "/brand-facebook.svg",
      url: "https://www.facebook.com/media/set/?vanity=indeoravoyages&set=a.2006487319457629",
      aria_label: "Indeora Voyages sur Facebook"
    },
    {
      name: "Instagram",
      icon: "/brand-instagram.svg",
      url: "https://www.instagram.com/indeoravoyages/",
      aria_label: "Indeora Voyages sur Instagram"
    }
  ]
};

const DEFAULT_EXPLORE = {
  title: "Explorer",
  links: [
    { label: "Nos destinations", url: "/destinations" },
    { label: "La collection", url: "/voyages" },
    { label: "Inspirations & festivals", url: "/inspirations" },
    { label: "Voyage sur mesure", url: "/voyage-sur-mesure" },
    { label: "Yoga & Ayurveda", url: "/yoga-ayurveda" },
    { label: "L'esprit Indeora", url: "/esprit-indeora" }
  ]
};

const DEFAULT_PREPARE = {
  title: "Préparer votre voyage",
  links: [
    { label: "Qui sommes-nous ?", url: "/a-propos" },
    { label: "Notre façon de voyager", url: "/experiences" },
    { label: "Conseils pratiques", url: "/conseils-pratiques" },
    { label: "Conditions de voyage", url: "/conditions-de-voyage" },
    { label: "Questions fréquentes", url: "/faq" },
    { label: "Toutes les pages", url: "/plan-du-site" }
  ]
};

const DEFAULT_CONTACT = {
  title: "Parlons de votre projet",
  country_label: "France & Inde",
  subtext: "Des échanges en français,\nune équipe sur le terrain.",
  action_text: "ÉCRIRE À NOTRE ÉQUIPE",
  action_url: "mailto:bonjour@indeoravoyages.com",
  main_email: "bonjour@indeoravoyages.com",
  contacts: [
    {
      name: "Vishnu · Inde",
      phone: "+91 93514 21959",
      url: "https://wa.me/919351421959"
    },
    {
      name: "Xavier · France",
      phone: "+33 7 54 37 66 40",
      url: "https://wa.me/33754376640"
    }
  ],
  secondary_email: "xavier@indeoravoyages.com"
};

const DEFAULT_BADGES = {
  items: [
    { image: "/logo-tids.png", alt: "IATA TIDS", link: "" },
    { image: "/logo-msme.png", alt: "MSME", link: "" },
    { image: "/logo-startup.png", alt: "Startup India", link: "" }
  ],
  back_to_top_text: "Retour en haut"
};

const DEFAULT_BOTTOM = {
  copyright: "© 2026 Indeora Voyages Private Limited · Tous droits réservés",
  domain_name: "indeoravoyages.com",
  domain_url: "https://www.indeoravoyages.com",
  language: "FR · Français",
  links: [
    { label: "Plan du site", url: "/plan-du-site", is_button: false },
    { label: "Conditions de vente", url: "/conditions-de-voyage", is_button: false },
    { label: "Cookies", url: "/cookies", is_button: false },
    { label: "Mentions légales & CGU", url: "/mentions-legales-cgu", is_button: false },
    { label: "Préférences cookies", url: "", is_button: true }
  ],
  credits_title: "Crédits photographiques",
  credits_paragraphs: [
    "Portraits, visuels yoga et carte : repris du site Indeora Voyages fourni comme référence. Visuels illustratifs pour les séjours de bien-être.",
    "Photographies additionnelles recadrées : Ladakh, Siddharthguj, CC BY 3.0 ; Varanasi, neverbutterfly, CC BY 2.0 ; Holi, Imghosh anjan, CC BY-SA 4.0.",
    "Visuels de référence extraits de la capture et de l'enregistrement fournis. Taj Mahal : Rangan Datta Wiki, CC BY-SA 4.0. Jaipur : Chainwit., CC BY-SA 4.0. Kerala : Vyacheslav Argenberg, CC BY 4.0. Cadrages adaptés."
  ]
};

// Comprehensive Theme Controls matching Reference Photo 1
const DEFAULT_FOOTER_THEME = {
  section: {
    backgroundColor: '#303637',
    color: '#d1cec7',
    padding: '80px 24px 40px',
    margin: '0px',
    border: '0px',
    borderRadius: '0px',
    width: '100%',
    height: ''
  },
  headings: {
    color: '#e8c99b',
    backgroundColor: '',
    fontSize: '22px',
    fontWeight: '400',
    fontFamily: "'Playfair Display', serif",
    letterSpacing: 'normal',
    lineHeight: '1.3',
    margin: '0 0 20px',
    padding: '0px'
  },
  text: {
    color: '#d1cec7',
    backgroundColor: '',
    fontSize: '14px',
    fontWeight: '400',
    fontFamily: "'DM Sans', sans-serif",
    letterSpacing: 'normal',
    lineHeight: '1.7',
    margin: '0 0 16px',
    padding: '0px'
  },
  links: {
    color: '#f3f3f3',
    backgroundColor: '',
    fontSize: '14px',
    fontWeight: '400',
    letterSpacing: 'normal',
    lineHeight: '1.8',
    margin: '0px',
    padding: '0px'
  },
  recognition: {
    backgroundColor: '',
    padding: '24px 0',
    margin: '0px',
    border: '0px',
    borderRadius: '0px',
    gap: '24px'
  },
  bottomRow: {
    backgroundColor: '',
    color: '#a3a099',
    fontSize: '12px',
    padding: '20px 0 0',
    margin: '0px',
    border: '0px'
  }
};

export default function AdminFooterPage() {
  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState('');
  const [error, setError] = useState('');

  // Section States
  const [main, setMain] = useState(DEFAULT_MAIN);
  const [explore, setExplore] = useState(DEFAULT_EXPLORE);
  const [prepare, setPrepare] = useState(DEFAULT_PREPARE);
  const [contact, setContact] = useState(DEFAULT_CONTACT);
  const [badges, setBadges] = useState(DEFAULT_BADGES);
  const [bottom, setBottom] = useState(DEFAULT_BOTTOM);
  const [theme, setTheme] = useState(DEFAULT_FOOTER_THEME);

  // Loading States
  const [savingMain, setSavingMain] = useState(false);
  const [savingExplore, setSavingExplore] = useState(false);
  const [savingPrepare, setSavingPrepare] = useState(false);
  const [savingContact, setSavingContact] = useState(false);
  const [savingBadges, setSavingBadges] = useState(false);
  const [savingBottom, setSavingBottom] = useState(false);
  const [savingTheme, setSavingTheme] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  // Fetch initial data
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const res = await fetch('/api/admin/footer');
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            if (json.data.main) setMain(json.data.main);
            if (json.data.explore) setExplore(json.data.explore);
            if (json.data.prepare) setPrepare(json.data.prepare);
            if (json.data.contact) setContact(json.data.contact);
            if (json.data.badges) setBadges(json.data.badges);
            if (json.data.bottom) setBottom(json.data.bottom);
            if (json.data.theme) {
              const th = json.data.theme;
              // Normalize theme object if loaded from old simple schema
              if (th.section) {
                setTheme({ ...DEFAULT_FOOTER_THEME, ...th });
              } else {
                setTheme({
                  ...DEFAULT_FOOTER_THEME,
                  section: {
                    ...DEFAULT_FOOTER_THEME.section,
                    backgroundColor: th.background_color || '#302e29',
                    padding: th.padding || '80px 24px 40px',
                    fontSize: th.font_size || '14px'
                  },
                  headings: {
                    ...DEFAULT_FOOTER_THEME.headings,
                    color: th.heading_color || '#e8c99b'
                  },
                  text: {
                    ...DEFAULT_FOOTER_THEME.text,
                    color: th.text_color || '#d1cec7'
                  }
                });
              }
            }
          }
        }
      } catch (err) {
        console.error('Failed to load footer data:', err);
        setError('Impossible de charger les données du footer.');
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

  // Image upload handler
  const handleImageUpload = async (e, onUploaded) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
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

  // Generic Save Section Handler
  const handleSaveSection = async (endpoint, data, setBusy, successMsg) => {
    try {
      setBusy(true);
      setError('');
      const res = await fetch(`/api/admin/footer/${endpoint}`, {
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
          Chargement des données du footer...
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 h-full overflow-y-auto w-full">
      <div className="w-full">
        {/* Top Breadcrumb & Page Heading (identical to reference) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b border-gray-200 gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <Link href="/admin" className="hover:text-blue-600 transition">Admin</Link>
              <span>/</span>
              <span className="text-gray-900 font-medium">Footer Global</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 font-serif">
              Footer Global — Page Management
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Gérez le contenu éditorial, les colonnes de navigation, logos institutionnels et le design du pied de page.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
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

        {/* ============================================================ */}
        {/* 1. BRAND STORY / HERO FOOTER SECTION (Ref: Photo 1 Card Layout) */}
        {/* ============================================================ */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              1. Colonne Marque, Logo & Réseaux (Haut de page Footer)
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Modifiez l’accroche principale, la présentation de l’agence, le logo officiel et les liens vers vos réseaux sociaux.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  EYEBROW / TITRE ACCROCHE
                </label>
                <input
                  type="text"
                  value={main.title || ''}
                  onChange={(e) => setMain({ ...main, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="Votre passage vers l'Inde"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  LIEN DU LOGO (LIEN D'ACCUEIL)
                </label>
                <input
                  type="text"
                  value={main.logo_link || '/'}
                  onChange={(e) => setMain({ ...main, logo_link: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="/"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  DESCRIPTION (SOUS-TITRE / PRÉSENTATION)
                </label>
                <textarea
                  value={main.description || ''}
                  onChange={(e) => setMain({ ...main, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm resize-y"
                  rows={3}
                  placeholder="Voyages sur mesure en Inde, imaginés par une équipe locale francophone."
                />
              </div>

              {/* Image Upload Input + Preview (Identical to Reference Photo 1) */}
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  IMAGE DU LOGO (FOOTER LOGO IMAGE)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    setUploadingLogo(true);
                    handleImageUpload(e, (url) => {
                      setMain((prev) => ({ ...prev, logo: url }));
                      setUploadingLogo(false);
                    });
                  }}
                  disabled={uploadingLogo}
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none text-sm bg-white cursor-pointer file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                />
                {uploadingLogo && (
                  <p className="text-xs text-emerald-600 mt-1">Téléchargement en cours...</p>
                )}
                <div className="mt-2.5 flex items-center gap-3">
                  <input
                    type="text"
                    value={main.logo || ''}
                    onChange={(e) => setMain({ ...main, logo: e.target.value })}
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-xs text-gray-700 focus:outline-none"
                    placeholder="URL de l'image (ex: /indeora-logo.png)"
                  />
                </div>
                {main.logo && (
                  <div className="mt-3 relative w-full h-32 rounded-lg overflow-hidden border border-gray-700 bg-[#302e29] p-4 flex items-center justify-center">
                    <img
                      src={main.logo}
                      alt={main.logo_alt || "Logo preview"}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TEXTE ALTERNATIF (ALT DU LOGO)
                </label>
                <input
                  type="text"
                  value={main.logo_alt || ''}
                  onChange={(e) => setMain({ ...main, logo_alt: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="Indeora Voyages · Voyage autrement"
                />
              </div>
            </div>

            {/* Social Media Links inside Section 1 */}
            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                  RÉSEAUX SOCIAUX (ICÔNES & LIENS)
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setMain({
                      ...main,
                      socials: [
                        ...(main.socials || []),
                        { name: 'Nouveau', icon: '/brand-facebook.svg', url: '#', aria_label: 'Réseau' }
                      ]
                    })
                  }
                  className="text-xs text-emerald-700 font-semibold hover:underline"
                >
                  + Ajouter un réseau
                </button>
              </div>

              <div className="space-y-3">
                {main.socials &&
                  main.socials.map((social, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row items-center gap-3 p-3 bg-gray-50 border rounded-lg">
                      <input
                        type="text"
                        placeholder="Nom (Facebook)"
                        value={social.name || ''}
                        onChange={(e) => {
                          const next = [...main.socials];
                          next[idx].name = e.target.value;
                          setMain({ ...main, socials: next });
                        }}
                        className="w-full sm:w-1/4 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <input
                        type="text"
                        placeholder="URL de destination"
                        value={social.url || ''}
                        onChange={(e) => {
                          const next = [...main.socials];
                          next[idx].url = e.target.value;
                          setMain({ ...main, socials: next });
                        }}
                        className="w-full sm:w-1/3 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <input
                        type="text"
                        placeholder="Icône SVG (/brand-facebook.svg)"
                        value={social.icon || ''}
                        onChange={(e) => {
                          const next = [...main.socials];
                          next[idx].icon = e.target.value;
                          setMain({ ...main, socials: next });
                        }}
                        className="w-full sm:w-1/3 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = main.socials.filter((_, i) => i !== idx);
                          setMain({ ...main, socials: next });
                        }}
                        className="text-red-500 hover:text-red-700 text-sm px-2 font-bold"
                        title="Supprimer"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            {/* Action Buttons (Ref: Photo 1 style) */}
            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingMain || loading}
                onClick={() => handleSaveSection('main', main, setSavingMain, 'Marque et réseaux sauvegardés avec succès !')}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingMain ? 'Enregistrement...' : 'Enregistrer Marque'}
              </button>
              <button
                type="button"
                disabled={savingMain || loading}
                onClick={() => setMain({ ...DEFAULT_MAIN })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. COLONNE 2: EXPLORER                                       */}
        {/* ============================================================ */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              2. Colonne « Explorer »
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Gérez le titre de rubrique et les liens vers les destinations, circuits et inspirations.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                TITRE DE LA COLONNE
              </label>
              <input
                type="text"
                value={explore.title || ''}
                onChange={(e) => setExplore({ ...explore, title: e.target.value })}
                className="w-full max-w-md px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                  LIENS DE NAVIGATION
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setExplore({
                      ...explore,
                      links: [...(explore.links || []), { label: 'Nouveau lien', url: '/' }]
                    })
                  }
                  className="text-xs text-emerald-700 font-semibold hover:underline"
                >
                  + Ajouter un lien
                </button>
              </div>

              <div className="space-y-3">
                {explore.links &&
                  explore.links.map((link, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 border rounded-lg">
                      <span className="text-xs font-mono text-gray-400 w-6">#{idx + 1}</span>
                      <input
                        type="text"
                        placeholder="Texte du lien"
                        value={link.label || ''}
                        onChange={(e) => {
                          const next = [...explore.links];
                          next[idx].label = e.target.value;
                          setExplore({ ...explore, links: next });
                        }}
                        className="flex-1 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <input
                        type="text"
                        placeholder="URL (/destinations)"
                        value={link.url || ''}
                        onChange={(e) => {
                          const next = [...explore.links];
                          next[idx].url = e.target.value;
                          setExplore({ ...explore, links: next });
                        }}
                        className="flex-1 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = explore.links.filter((_, i) => i !== idx);
                          setExplore({ ...explore, links: next });
                        }}
                        className="text-red-500 hover:text-red-700 text-sm px-2 font-bold"
                        title="Supprimer"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingExplore || loading}
                onClick={() => handleSaveSection('explore', explore, setSavingExplore, 'Colonne Explorer sauvegardée avec succès !')}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingExplore ? 'Enregistrement...' : 'Enregistrer Explorer'}
              </button>
              <button
                type="button"
                disabled={savingExplore || loading}
                onClick={() => setExplore({ ...DEFAULT_EXPLORE })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3. COLONNE 3: PRÉPARER VOTRE VOYAGE                          */}
        {/* ============================================================ */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              3. Colonne « Préparer votre voyage »
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Gérez les liens utiles de préparation : Conseils pratiques, Conditions de voyage, FAQ, Plan du site.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                TITRE DE LA COLONNE
              </label>
              <input
                type="text"
                value={prepare.title || ''}
                onChange={(e) => setPrepare({ ...prepare, title: e.target.value })}
                className="w-full max-w-md px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                  LIENS DE NAVIGATION
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setPrepare({
                      ...prepare,
                      links: [...(prepare.links || []), { label: 'Nouveau lien', url: '/' }]
                    })
                  }
                  className="text-xs text-emerald-700 font-semibold hover:underline"
                >
                  + Ajouter un lien
                </button>
              </div>

              <div className="space-y-3">
                {prepare.links &&
                  prepare.links.map((link, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 border rounded-lg">
                      <span className="text-xs font-mono text-gray-400 w-6">#{idx + 1}</span>
                      <input
                        type="text"
                        placeholder="Texte du lien"
                        value={link.label || ''}
                        onChange={(e) => {
                          const next = [...prepare.links];
                          next[idx].label = e.target.value;
                          setPrepare({ ...prepare, links: next });
                        }}
                        className="flex-1 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <input
                        type="text"
                        placeholder="URL (/conseils-pratiques)"
                        value={link.url || ''}
                        onChange={(e) => {
                          const next = [...prepare.links];
                          next[idx].url = e.target.value;
                          setPrepare({ ...prepare, links: next });
                        }}
                        className="flex-1 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = prepare.links.filter((_, i) => i !== idx);
                          setPrepare({ ...prepare, links: next });
                        }}
                        className="text-red-500 hover:text-red-700 text-sm px-2 font-bold"
                        title="Supprimer"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingPrepare || loading}
                onClick={() => handleSaveSection('prepare', prepare, setSavingPrepare, 'Colonne Préparer sauvegardée avec succès !')}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingPrepare ? 'Enregistrement...' : 'Enregistrer Préparer'}
              </button>
              <button
                type="button"
                disabled={savingPrepare || loading}
                onClick={() => setPrepare({ ...DEFAULT_PREPARE })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4. COLONNE 4: PARLONS DE VOTRE PROJET (CONTACTS)            */}
        {/* ============================================================ */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              4. Colonne « Parlons de votre projet » (Contacts & WhatsApp)
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Gérez les conseillers en France & en Inde, les coordonnées WhatsApp, boutons CTA et emails.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITRE DE LA SECTION
                </label>
                <input
                  type="text"
                  value={contact.title || ''}
                  onChange={(e) => setContact({ ...contact, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  LIBELLÉ LOCALISATION (EX: France & Inde)
                </label>
                <input
                  type="text"
                  value={contact.country_label || ''}
                  onChange={(e) => setContact({ ...contact, country_label: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  SOUS-TITRE / EXPLICATION
                </label>
                <textarea
                  rows={2}
                  value={contact.subtext || ''}
                  onChange={(e) => setContact({ ...contact, subtext: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TEXTE BOUTON ACTION
                </label>
                <input
                  type="text"
                  value={contact.action_text || ''}
                  onChange={(e) => setContact({ ...contact, action_text: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  LIEN BOUTON ACTION
                </label>
                <input
                  type="text"
                  value={contact.action_url || ''}
                  onChange={(e) => setContact({ ...contact, action_url: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  EMAIL PRINCIPAL
                </label>
                <input
                  type="email"
                  value={contact.main_email || ''}
                  onChange={(e) => setContact({ ...contact, main_email: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  EMAIL SECONDAIRE (XAVIER)
                </label>
                <input
                  type="email"
                  value={contact.secondary_email || ''}
                  onChange={(e) => setContact({ ...contact, secondary_email: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>

            {/* Counselors Contact List */}
            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                  CONSEILLERS & NUMÉROS DE TÉLÉPHONE (WHATSAPP)
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setContact({
                      ...contact,
                      contacts: [
                        ...(contact.contacts || []),
                        { name: 'Nouveau conseiller', phone: '+91 ...', url: 'https://wa.me/...' }
                      ]
                    })
                  }
                  className="text-xs text-emerald-700 font-semibold hover:underline"
                >
                  + Ajouter un contact
                </button>
              </div>

              <div className="space-y-3">
                {contact.contacts &&
                  contact.contacts.map((c, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row items-center gap-3 p-3 bg-gray-50 border rounded-lg">
                      <input
                        type="text"
                        placeholder="Nom (Vishnu · Inde)"
                        value={c.name || ''}
                        onChange={(e) => {
                          const next = [...contact.contacts];
                          next[idx].name = e.target.value;
                          setContact({ ...contact, contacts: next });
                        }}
                        className="w-full sm:w-1/3 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <input
                        type="text"
                        placeholder="Numéro (+91 93514 21959)"
                        value={c.phone || ''}
                        onChange={(e) => {
                          const next = [...contact.contacts];
                          next[idx].phone = e.target.value;
                          setContact({ ...contact, contacts: next });
                        }}
                        className="w-full sm:w-1/3 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <input
                        type="text"
                        placeholder="Lien WhatsApp (https://wa.me/...)"
                        value={c.url || ''}
                        onChange={(e) => {
                          const next = [...contact.contacts];
                          next[idx].url = e.target.value;
                          setContact({ ...contact, contacts: next });
                        }}
                        className="w-full sm:w-1/3 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = contact.contacts.filter((_, i) => i !== idx);
                          setContact({ ...contact, contacts: next });
                        }}
                        className="text-red-500 hover:text-red-700 text-sm px-2 font-bold"
                        title="Supprimer"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingContact || loading}
                onClick={() => handleSaveSection('contact', contact, setSavingContact, 'Section Contacts enregistrée avec succès !')}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingContact ? 'Enregistrement...' : 'Enregistrer Contacts'}
              </button>
              <button
                type="button"
                disabled={savingContact || loading}
                onClick={() => setContact({ ...DEFAULT_CONTACT })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 5. BADGES INSTITUTIONNELS & RETOUR EN HAUT                   */}
        {/* ============================================================ */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              5. Badges de Certification & Retour Haut
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Gérez les logos de certifications (IATA TIDS, MSME, Startup India) et le bouton de retour au sommet.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                TEXTE DU BOUTON RETOUR EN HAUT
              </label>
              <input
                type="text"
                value={badges.back_to_top_text || ''}
                onChange={(e) => setBadges({ ...badges, back_to_top_text: e.target.value })}
                className="w-full max-w-xs px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-4">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                  BADGES OFFICIELS & CERTIFICATIONS
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setBadges({
                      ...badges,
                      items: [...(badges.items || []), { image: '', alt: 'Nouveau Badge', link: '' }]
                    })
                  }
                  className="text-xs text-emerald-700 font-semibold hover:underline"
                >
                  + Ajouter un badge
                </button>
              </div>

              <div className="space-y-4">
                {badges.items &&
                  badges.items.map((badge, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Badge #{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const next = badges.items.filter((_, i) => i !== idx);
                            setBadges({ ...badges, items: next });
                          }}
                          className="text-red-500 hover:text-red-700 text-xs font-semibold"
                        >
                          Supprimer ce badge
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[11px] text-gray-600 mb-1">Texte alternatif (Alt)</label>
                          <input
                            type="text"
                            value={badge.alt || ''}
                            onChange={(e) => {
                              const next = [...badges.items];
                              next[idx].alt = e.target.value;
                              setBadges({ ...badges, items: next });
                            }}
                            className="w-full px-2.5 py-1.5 border rounded text-xs bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] text-gray-600 mb-1">Lien Optionnel</label>
                          <input
                            type="text"
                            value={badge.link || ''}
                            onChange={(e) => {
                              const next = [...badges.items];
                              next[idx].link = e.target.value;
                              setBadges({ ...badges, items: next });
                            }}
                            placeholder="https://..."
                            className="w-full px-2.5 py-1.5 border rounded text-xs bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] text-gray-600 mb-1">Image URL / Upload</label>
                          <div className="flex gap-2 items-center">
                            <input
                              type="text"
                              value={badge.image || ''}
                              onChange={(e) => {
                                const next = [...badges.items];
                                next[idx].image = e.target.value;
                                setBadges({ ...badges, items: next });
                              }}
                              className="flex-1 px-2.5 py-1.5 border rounded text-xs bg-white"
                            />
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  handleImageUpload(e, (url) => {
                                    const next = [...badges.items];
                                    next[idx].image = url;
                                    setBadges({ ...badges, items: next });
                                  });
                                }
                              }}
                              className="text-[10px] w-24 file:py-1 file:px-2 file:rounded file:border file:border-gray-300"
                            />
                          </div>
                        </div>
                      </div>

                      {badge.image && (
                        <div className="pt-1 flex items-center gap-3">
                          <span className="text-[11px] text-gray-500">Aperçu :</span>
                          <div className="w-12 h-12 bg-white rounded-full p-1 border shadow-xs flex items-center justify-center">
                            <img src={badge.image} alt={badge.alt} className="max-w-full max-h-full object-contain" />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingBadges || loading}
                onClick={() => handleSaveSection('badges', badges, setSavingBadges, 'Badges sauvegardés avec succès !')}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingBadges ? 'Enregistrement...' : 'Enregistrer Badges'}
              </button>
              <button
                type="button"
                disabled={savingBadges || loading}
                onClick={() => setBadges({ ...DEFAULT_BADGES })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 6. BAS DE PAGE & CRÉDITS PHOTOGRAPHIQUES                    */}
        {/* ============================================================ */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              6. Bas de Page, Mentions Légales & Crédits
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Gérez le copyright, nom de domaine, indicateur de langue, liens de navigation légaux et crédits photographiques.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TEXTE DE COPYRIGHT
                </label>
                <input
                  type="text"
                  value={bottom.copyright || ''}
                  onChange={(e) => setBottom({ ...bottom, copyright: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  NOM DE DOMAINE AFFICHÉ
                </label>
                <input
                  type="text"
                  value={bottom.domain_name || ''}
                  onChange={(e) => setBottom({ ...bottom, domain_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  URL DU DOMAINE
                </label>
                <input
                  type="text"
                  value={bottom.domain_url || ''}
                  onChange={(e) => setBottom({ ...bottom, domain_url: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  INDICATEUR DE LANGUE
                </label>
                <input
                  type="text"
                  value={bottom.language || ''}
                  onChange={(e) => setBottom({ ...bottom, language: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITRE DE LA SECTION CRÉDITS
                </label>
                <input
                  type="text"
                  value={bottom.credits_title || ''}
                  onChange={(e) => setBottom({ ...bottom, credits_title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>

            {/* Legal Links List */}
            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                  LIENS LÉGAUX (PLAN DU SITE, CGU, COOKIES)
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setBottom({
                      ...bottom,
                      links: [...(bottom.links || []), { label: 'Nouveau lien', url: '/', is_button: false }]
                    })
                  }
                  className="text-xs text-emerald-700 font-semibold hover:underline"
                >
                  + Ajouter un lien légal
                </button>
              </div>

              <div className="space-y-3">
                {bottom.links &&
                  bottom.links.map((link, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row items-center gap-3 p-3 bg-gray-50 border rounded-lg">
                      <input
                        type="text"
                        placeholder="Libellé du lien"
                        value={link.label || ''}
                        onChange={(e) => {
                          const next = [...bottom.links];
                          next[idx].label = e.target.value;
                          setBottom({ ...bottom, links: next });
                        }}
                        className="w-full sm:w-1/2 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <input
                        type="text"
                        placeholder="URL (/plan-du-site)"
                        value={link.url || ''}
                        onChange={(e) => {
                          const next = [...bottom.links];
                          next[idx].url = e.target.value;
                          setBottom({ ...bottom, links: next });
                        }}
                        disabled={link.is_button}
                        className="w-full sm:w-1/3 px-3 py-1.5 border rounded text-xs bg-white disabled:bg-gray-100"
                      />
                      <label className="flex items-center gap-1.5 text-xs text-gray-600 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={!!link.is_button}
                          onChange={(e) => {
                            const next = [...bottom.links];
                            next[idx].is_button = e.target.checked;
                            setBottom({ ...bottom, links: next });
                          }}
                        />
                        Bouton Modal
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          const next = bottom.links.filter((_, i) => i !== idx);
                          setBottom({ ...bottom, links: next });
                        }}
                        className="text-red-500 hover:text-red-700 text-sm px-2 font-bold"
                        title="Supprimer"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            {/* Credits Paragraphs */}
            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                  PARAGRAPHES DES CRÉDITS PHOTOGRAPHIQUES
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setBottom({
                      ...bottom,
                      credits_paragraphs: [...(bottom.credits_paragraphs || []), 'Nouveau texte de crédits...']
                    })
                  }
                  className="text-xs text-emerald-700 font-semibold hover:underline"
                >
                  + Ajouter un paragraphe
                </button>
              </div>

              <div className="space-y-3">
                {bottom.credits_paragraphs &&
                  bottom.credits_paragraphs.map((p, idx) => (
                    <div key={idx} className="flex gap-3 items-start p-3 bg-gray-50 border rounded-lg">
                      <span className="text-xs font-mono text-gray-400 mt-2">#{idx + 1}</span>
                      <textarea
                        rows={2}
                        value={p}
                        onChange={(e) => {
                          const next = [...bottom.credits_paragraphs];
                          next[idx] = e.target.value;
                          setBottom({ ...bottom, credits_paragraphs: next });
                        }}
                        className="flex-1 px-3 py-1.5 border rounded text-xs bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = bottom.credits_paragraphs.filter((_, i) => i !== idx);
                          setBottom({ ...bottom, credits_paragraphs: next });
                        }}
                        className="text-red-500 hover:text-red-700 text-sm px-2 mt-2 font-bold"
                        title="Supprimer"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingBottom || loading}
                onClick={() => handleSaveSection('bottom', bottom, setSavingBottom, 'Bas de page sauvegardé avec succès !')}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingBottom ? 'Enregistrement...' : 'Enregistrer Bas de Page'}
              </button>
              <button
                type="button"
                disabled={savingBottom || loading}
                onClick={() => setBottom({ ...DEFAULT_BOTTOM })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 7. FOOTER THEME & STYLING (Ref: Photo 1 Theme Controls)       */}
        {/* ============================================================ */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              7. Footer Typography & Theme (Styles Globaux)
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Personnalisez les styles du Footer (couleurs de fond #302e29, polices, dimensions, espacements, bordures).
            </p>
          </div>

          <div className="space-y-6">
            {Object.keys(DEFAULT_FOOTER_THEME).map((element) => (
              <ThemeControls
                key={element}
                title={
                  {
                    section: 'Footer Complete Section (Conteneur principal #302e29)',
                    headings: 'Footer Headings (Titres H2, H3)',
                    text: 'Footer Body Text (Paragraphes & Textes)',
                    links: 'Footer Navigation Links (Liens)',
                    recognition: 'Footer Recognition Row (Badges & Logos)',
                    bottomRow: 'Footer Bottom Row (Copyright & Légal)'
                  }[element] || element
                }
                value={{ ...DEFAULT_FOOTER_THEME[element], ...(theme[element] || {}) }}
                onChange={(field, value) =>
                  setTheme((prev) => ({
                    ...prev,
                    [element]: { ...(prev[element] || {}), [field]: value }
                  }))
                }
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="button"
                disabled={savingTheme || loading}
                onClick={() => handleSaveSection('theme', theme, setSavingTheme, 'Thème du footer sauvegardé avec succès !')}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingTheme ? 'Enregistrement...' : 'Enregistrer Footer Theme'}
              </button>
              <button
                type="button"
                disabled={savingTheme || loading}
                onClick={() => setTheme({ ...DEFAULT_FOOTER_THEME })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser Footer Theme
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
