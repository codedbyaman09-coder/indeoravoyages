'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  "breadcrumbHome": "Accueil",
  "breadcrumbDestinations": "Inspirations",
  "breadcrumbText": "Créer mon voyage",
  "image": "",
  "imageAlt": "Créer mon voyage",
  "eyebrow": "VOTRE VOYAGE COMMENCE PAR UN ÉCHANGE",
  "title": "Et si l’Inde devenait\nvotre histoire ?",
  "desc": "Une idée précise ou une simple envie d’Inde : parlons de ce qui vous appelle. Notre équipe vous accompagne en français, depuis la France et depuis l’Inde."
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
  box4_title: "Assistance voyage 24h/24 et 7j/7",
  box4_desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
};

const DEFAULT_CONTACTS = {
  "india_initial": "VS",
  "india_image": "",
  "india_eyebrow": "EN INDE · BIKANER, RAJASTHAN",
  "india_name": "Vishnu Swami",
  "india_desc": "Votre parcours, les rencontres et le regard du terrain.",
  "india_phone": "+91 93514 21959",
  "india_phoneLink": "https://wa.me/919351421959",
  "india_email": "bonjour@indeoravoyages.com",
  "india_linkText": "Écrire sur WhatsApp →",
  "india_linkUrl": "https://wa.me/919351421959",
  "france_initial": "X",
  "france_image": "",
  "france_eyebrow": "EN FRANCE · RELATION VOYAGEURS",
  "france_name": "Xavier",
  "france_desc": "Un échange en français pour préparer votre voyage.",
  "france_phone": "+33 7 54 37 66 40",
  "france_phoneLink": "https://wa.me/33754376640",
  "france_email": "xavier@indeoravoyages.com",
  "france_linkText": "",
  "france_linkUrl": ""
};
const DEFAULT_ENQUIRY = {
  "asideTitle": "Parlons de votre projet de voyage.",
  "asideDesc1": "Vous n’avez pas besoin d’avoir tout décidé. Une période, quelques lieux ou une façon de voyager suffisent pour commencer.",
  "asideDesc2": "Vishnu et l’équipe Indeora vous accompagnent en français pour construire la suite.",
  "asideLinkText": "ÉCRIRE DIRECTEMENT",
  "asideLinkUrl": "mailto:bonjour@indeoravoyages.com",
  "eyebrow": "VOTRE PROJET, EN QUELQUES MOTS",
  "title": "Dessinons le début.",
  "desc": "Ce formulaire prépare un e-mail pour l’interlocuteur choisi. Vous le relisez dans votre messagerie avant de l’envoyer.",
  "nameLabel": "Votre nom",
  "emailLabel": "Votre adresse e-mail",
  "phoneLabel": "Votre téléphone",
  "phonePlaceholder": "Facultatif · avec indicatif du pays",
  "contactLabel": "Votre interlocuteur",
  "contactOptions": "Vishnu · Inde\nXavier · France\nJe souhaite vos conseils",
  "destinationLabel": "La région qui vous attire",
  "destinationOptions": "Je souhaite vos conseils\nRajasthan / Inde du Nord\nTamil Nadu / Kerala / Inde du Sud\nHimalaya & Ladakh\nGange & spiritualité\nYoga & Ayurveda",
  "travelersLabel": "Nombre de voyageurs",
  "travelersDefault": "2",
  "datesLabel": "Dates ou période envisagées",
  "datesPlaceholder": "Par exemple : février, deux semaines",
  "budgetLabel": "Budget indicatif par personne",
  "budgetPlaceholder": "Facultatif · hors vols internationaux",
  "wishesLabel": "Vos envies",
  "wishesPlaceholder": "Ce que vous aimez, les lieux dont vous rêvez, votre rythme…",
  "buttonText": "PRÉPARER MON MESSAGE",
  "note": "Le message s’ouvrira dans votre messagerie. Il sera envoyé uniquement lorsque vous choisirez de l’envoyer.",
  "indiaRecipient": "bonjour@indeoravoyages.com",
  "franceRecipient": "xavier@indeoravoyages.com",
  "step1Title": "Vous partagez vos envies.",
  "step1Desc": "Dates, lieux, rythme, budget : quelques repères suffisent pour commencer.",
  "step2Title": "Nous imaginons le parcours.",
  "step2Desc": "Un itinéraire cohérent, discuté avec vous et ajusté à vos préférences.",
  "step3Title": "Nous précisons les détails.",
  "step3Desc": "Hébergements, accompagnement et prestations figurent dans votre proposition."
};

const DEFAULT_HERO_THEME = {
  section: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  breadcrumbs: { color: '#f5f0e5', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.6', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  breadcrumbLink: { color: '#f8e5b8', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.6', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  breadcrumbCurrent: { color: '#f5f0e5', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.6', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  image: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  content: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  eyebrow: { color: '#ead2a3', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.85', letterSpacing: '1.8px', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' },
  title: { color: '#fff8e9', backgroundColor: '', fontSize: 'clamp(43px, 4.6vw, 68px)', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.12', letterSpacing: '-1px', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  titleEm: { color: 'inherit', backgroundColor: '', fontSize: 'inherit', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  desc: { color: '#f4f1e9', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.85', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '720px', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  caption: { color: '#ece9df', backgroundColor: '', fontSize: '10px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'right', lineHeight: '1.5', letterSpacing: '1.5px', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' }
};

const DEFAULT_CONTACTS_THEME = {
  section: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  article: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  initial: { color: '#817153', backgroundColor: '#f0eee7', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '110px', letterSpacing: 'normal', margin: '', padding: '', border: '1px solid #d5cdbd', borderRadius: '0', width: '90px', maxWidth: '90px', height: '110px', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' },
  eyebrow: { color: '#817153', backgroundColor: '', fontSize: '10px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.5', letterSpacing: '1.4px', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' },
  title: { color: '#292d2b', backgroundColor: '', fontSize: '34px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.2', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.8', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  phone: { color: '#292d2b', backgroundColor: '', fontSize: '24px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.4', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  email: { color: '#123f35', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.6', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  link: { color: '#a8762e', backgroundColor: '', fontSize: '12px', fontWeight: '500', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.5', letterSpacing: '0.5px', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' }
};

const DEFAULT_ENQUIRY_THEME = {
  section: { color: '', backgroundColor: 'transparent', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '40px 0', border: 'none', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '7%', objectFit: '', textTransform: 'none', objectPosition: '' },
  aside: { color: '', backgroundColor: 'transparent', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  title: { color: '#292d2b', backgroundColor: 'transparent', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.2', letterSpacing: 'normal', margin: '15px 0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  desc: { color: '#65675f', backgroundColor: 'transparent', fontSize: '14px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.8', letterSpacing: 'normal', margin: '0 0 20px', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  steps: { color: '#817153', backgroundColor: 'transparent', fontSize: '15px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.8', letterSpacing: 'normal', margin: '35px 0 0', padding: '20px 0', border: '1px solid #dedbd2', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '18px', objectFit: '', textTransform: 'none', objectPosition: '' },
  form: { color: '', backgroundColor: '#f5f3ec', fontSize: '', fontWeight: '', fontFamily: 'inherit', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '35px', border: '1px solid #dedbd2', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  formTitle: { color: '#292d2b', backgroundColor: 'transparent', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.2', letterSpacing: 'normal', margin: '15px 0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  label: { color: '#292d2b', backgroundColor: 'transparent', fontSize: '13px', fontWeight: '500', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.5', letterSpacing: '0.2px', margin: '0 0 8px', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  input: { color: '#292d2b', backgroundColor: '#fffefa', fontSize: '15px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', lineHeight: '1.5', letterSpacing: 'normal', margin: '0', padding: '13px 14px', border: '1px solid #d4d0c4', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  select: { color: '#292d2b', backgroundColor: '#fffefa', fontSize: '15px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', lineHeight: '1.5', letterSpacing: 'normal', margin: '0', padding: '13px 14px', border: '1px solid #d4d0c4', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  textarea: { color: '#292d2b', backgroundColor: '#fffefa', fontSize: '15px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', lineHeight: '1.5', letterSpacing: 'normal', margin: '0', padding: '13px 14px', border: '1px solid #d4d0c4', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  button: { color: '#ffffff', backgroundColor: '#123f35', fontSize: '14px', fontWeight: '600', fontFamily: 'inherit', textAlign: 'center', lineHeight: '1.5', letterSpacing: '1.5px', margin: '0', padding: '16px 28px', border: 'none', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' },
  note: { color: '#65675f', backgroundColor: 'transparent', fontSize: '12px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.6', letterSpacing: 'normal', margin: '15px 0 0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' }
};

const DEFAULT_WHY_THEME = {
  section: { color: '', backgroundColor: '#f0eee7', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '38px 0', border: '1px solid #dedbd2', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  heading: { color: '', backgroundColor: 'transparent', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0 0 30px', padding: '0', border: 'none', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '30px', objectFit: '', textTransform: 'none', objectPosition: '' },
  eyebrow: { color: '#817153', backgroundColor: 'transparent', fontSize: '11px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.5', letterSpacing: '2px', margin: '0 0 12px', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' },
  title: { color: '#292d2b', backgroundColor: 'transparent', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.15', letterSpacing: 'normal', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  titleEm: { color: '#292d2b', backgroundColor: 'transparent', fontSize: 'inherit', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'inherit', lineHeight: 'inherit', letterSpacing: 'inherit', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  link: { color: '#a8762e', backgroundColor: 'transparent', fontSize: '14px', fontWeight: '500', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.5', letterSpacing: 'normal', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  grid: { color: '', backgroundColor: 'transparent', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '28px', objectFit: '', textTransform: 'none', objectPosition: '' },
  article: { color: '', backgroundColor: 'transparent', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '0 0 0 24px', border: '1px solid #d4cdbd', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  illustration: { color: '#817153', backgroundColor: 'transparent', fontSize: '17px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '39px', letterSpacing: 'normal', margin: '0', padding: '0', border: '1px solid #b8a98e', borderRadius: '50%', width: '39px', maxWidth: '39px', height: '39px', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  boxTitle: { color: '#292d2b', backgroundColor: 'transparent', fontSize: '24px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.3', letterSpacing: 'normal', margin: '18px 0 13px', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  boxDesc: { color: '#424e46', backgroundColor: 'transparent', fontSize: '15px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.8', letterSpacing: 'normal', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' }
};

const DEFAULT_THEMES = {
  hero: DEFAULT_HERO_THEME,
  contacts: DEFAULT_CONTACTS_THEME,
  enquiry: DEFAULT_ENQUIRY_THEME,
  why: DEFAULT_WHY_THEME
};

const SECTIONS = [
  { key: 'hero', title: '1. Hero — Créer mon voyage', defaults: DEFAULT_HERO, elements: ['section', 'breadcrumbs', 'breadcrumbLink', 'breadcrumbCurrent', 'image', 'content', 'eyebrow', 'title', 'titleEm', 'desc', 'caption'] },
  { key: 'contacts', title: '2. Vos interlocuteurs — Vishnu et Xavier', defaults: DEFAULT_CONTACTS, elements: ['section', 'article', 'initial', 'eyebrow', 'title', 'desc', 'phone', 'email', 'link'] },
  { key: 'enquiry', title: '3. Projet de voyage — Texte, étapes et formulaire', defaults: DEFAULT_ENQUIRY, elements: ['section', 'aside', 'title', 'desc', 'steps', 'form', 'formTitle', 'label', 'input', 'select', 'textarea', 'button', 'note'] },
  { key: 'why', title: '4. Pourquoi voyager avec Indeora', defaults: DEFAULT_WHY, elements: ['section', 'heading', 'eyebrow', 'title', 'titleEm', 'link', 'grid', 'article', 'illustration', 'boxTitle', 'boxDesc'] },
];
const STYLE_FIELDS = ['color', 'backgroundColor', 'fontSize', 'fontWeight', 'fontFamily', 'textAlign', 'lineHeight', 'letterSpacing', 'margin', 'padding', 'border', 'borderRadius', 'width', 'maxWidth', 'height', 'gap', 'objectFit', 'opacity', 'display'];

export default function CreerMonVoyageAdminPage() {
  const [data, setData] = useState(() => Object.fromEntries(SECTIONS.map(s => [s.key, { ...s.defaults }])));
  const [themes, setThemes] = useState(() => ({
    hero: { ...DEFAULT_HERO_THEME },
    contacts: { ...DEFAULT_CONTACTS_THEME },
    enquiry: { ...DEFAULT_ENQUIRY_THEME },
    why: { ...DEFAULT_WHY_THEME }
  }));
  const [ready, setReady] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const abort = new AbortController();
    async function read(key) {
      const response = await fetch(`/api/admin/creer-mon-voyage/${key}`, { cache: 'no-store', signal: abort.signal });
      const result = await response.json();
      if (!response.ok || result.success === false) throw new Error(`${key} : ${result.message || 'Chargement impossible'}`);
      return result.data || {};
    }
    async function load() {
      const results = await Promise.all(SECTIONS.map(async section => {
        const content = await Promise.allSettled([read(section.key), read(`${section.key}-theme`)]);
        return { section, content };
      }));
      if (abort.signal.aborted) return;
      const errors = [];
      results.forEach(({ section, content: [fields, theme] }) => {
        if (fields.status === 'fulfilled') {
          setData(p => ({ ...p, [section.key]: { ...section.defaults, ...fields.value } }));
          setReady(p => ({ ...p, [section.key]: true }));
        } else errors.push(fields.reason.message);
        if (theme.status === 'fulfilled') {
          const dbTheme = theme.value || {};
          const defaultTheme = DEFAULT_THEMES[section.key] || {};
          const mergedTheme = {};
          section.elements.forEach(el => {
            mergedTheme[el] = {
              ...(defaultTheme[el] || {}),
              ...(dbTheme[el] || {})
            };
          });
          setThemes(p => ({ ...p, [section.key]: mergedTheme }));
          setReady(p => ({ ...p, [`${section.key}-theme`]: true }));
        } else errors.push(theme.reason.message);
      });
      setError(errors.join(' · '));
      setLoading(false);
    }
    load().catch(e => { if (!abort.signal.aborted) { setError(e.message); setLoading(false); } });
    return () => abort.abort();
  }, []);

  async function save(key, value) {
    setSaving(key); setError(''); setMessage('');
    try {
      const response = await fetch(`/api/admin/creer-mon-voyage/${key}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(value) });
      const result = await response.json();
      if (!response.ok || result.success === false) throw new Error(result.message || 'Enregistrement impossible');
      setMessage('Modifications enregistrées.');
    } catch (e) { setError(e.message); }
    finally { setSaving(''); }
  }

  async function resetContent(section) {
    if (!confirm(`Voulez-vous réinitialiser le contenu de "${section.title}" aux valeurs par défaut ?`)) return;
    setData(p => ({ ...p, [section.key]: { ...section.defaults } }));
    await save(section.key, section.defaults);
  }

  async function resetTheme(section) {
    if (!confirm(`Voulez-vous réinitialiser le thème de "${section.title}" ?`)) return;
    const defaultTheme = DEFAULT_THEMES[section.key] || {};
    setThemes(p => ({ ...p, [section.key]: { ...defaultTheme } }));
    await save(`${section.key}-theme`, defaultTheme);
  }

  const [uploadingImage, setUploadingImage] = useState(false);

  const handleImageUpload = async (e, sectionKey, fieldKey) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    setUploadingImage(true);
    setMessage('');
    setError('');
    try {
      const res = await fetch('/api/admin/upload-image', {
        method: 'POST',
        body: formData
      });
      const resData = await res.json();
      const imageUrl = resData.url || resData?.data?.url;
      if (res.ok && imageUrl) {
        setData(p => ({
          ...p,
          [sectionKey]: {
            ...p[sectionKey],
            [fieldKey]: imageUrl
          }
        }));
        setMessage('Image uploadée avec succès ! N’oubliez pas de cliquer sur "Enregistrer".');
      } else {
        setError(resData.message || 'Erreur lors du téléchargement de l’image.');
      }
    } catch (err) {
      console.error(err);
      setError('Erreur réseau lors de l’upload de l’image.');
    } finally {
      setUploadingImage(false);
    }
  };

  const inputClass = 'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white';
  return <div className="p-8 w-full">
    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
      <div><h1 className="text-3xl font-bold text-gray-900">Créer mon voyage</h1><p className="text-gray-500 mt-2">Hero, interlocuteurs, formulaire de voyage et Pourquoi Indeora.</p></div>
      <Link href="/creer-mon-voyage" target="_blank" className="text-emerald-700 underline">Voir la page →</Link>
    </div>
    {error && <p role="alert" className="bg-red-50 text-red-700 p-4 mb-6">{error}</p>}
    {message && <p role="status" className="bg-emerald-50 text-emerald-800 p-4 mb-6">{message}</p>}
    {loading && <p className="mb-4">Chargement…</p>}
    {SECTIONS.map(section => <section key={section.key} className="bg-white border rounded-xl shadow-sm p-6 mb-8">
      <h2 className="text-xl font-semibold border-b pb-4 mb-5">{section.title}</h2>
      <fieldset disabled={loading || !!saving || !ready[section.key]}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Object.keys(section.defaults).map(key => {
            const isImageField = key.toLowerCase() === 'image' || key.toLowerCase().endsWith('image');
            if (isImageField) {
              return (
                <div key={key} className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-600">
                    {key.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2')} (Lien URL ou chemin)
                  </label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="/kerala-opt-1600.webp ou URL"
                    value={data[section.key]?.[key] ?? ''}
                    onChange={e => setData(p => ({ ...p, [section.key]: { ...p[section.key], [key]: e.target.value } }))}
                  />
                  <div className="pt-1">
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Upload Image (Télécharger un fichier)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingImage}
                      onChange={e => handleImageUpload(e, section.key, key)}
                      className="w-full text-xs text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-gray-100 hover:file:bg-gray-200 file:cursor-pointer border border-gray-300 rounded-lg p-1 bg-white focus:outline-none"
                    />
                  </div>
                  {data[section.key]?.[key] && (
                    <div className="flex items-center gap-2 mt-2 bg-gray-50 p-2 rounded-lg border border-gray-200">
                      <img
                        src={data[section.key][key]}
                        alt="Preview"
                        className="h-14 w-20 object-cover rounded border"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                      <span className="text-xs text-gray-500 truncate">{data[section.key][key]}</span>
                    </div>
                  )}
                </div>
              );
            }
            return (
              <label key={key} className="block">
                <span className="block text-xs font-semibold text-gray-600 mb-2">{key.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2')}</span>
                <textarea rows={/desc|options|title|note/i.test(key) ? 3 : 1} className={inputClass} value={data[section.key]?.[key] ?? ''} onChange={e => setData(p => ({ ...p, [section.key]: { ...p[section.key], [key]: e.target.value } }))} />
              </label>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-5">
          <button type="button" onClick={() => save(section.key, data[section.key])} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg disabled:opacity-50 text-sm shadow-sm transition">
            {saving === section.key ? 'Enregistrement…' : 'Enregistrer'}
          </button>
          <button type="button" onClick={() => resetContent(section)} className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-5 py-2 rounded-lg disabled:opacity-50 text-sm transition">
            Réinitialiser
          </button>
        </div>
      </fieldset>
      <div className="theme-editor">
        <h3 className="theme-editor-title">{section.key === 'hero' ? 'Hero' : section.title.replace(/^\d+\.\s*/, '')} Theme &amp; Styling</h3>
        <p className="theme-editor-note">Leave a field empty to use the existing theme. Use CSS values such as #292d2b, 18px, 600, or 20px 0.</p>
        <fieldset disabled={loading || !!saving || !ready[`${section.key}-theme`]}>
          {section.elements.map(element => <div key={element} className="theme-panel">
            <h4>{({
              section: section.key === 'hero' ? 'Complete Hero Section' : `Section Container (${section.title.replace(/^\d+\.\s*/, '')})`,
              image: 'Background Image',
              breadcrumbs: 'Breadcrumbs Bar',
              breadcrumbLink: 'Breadcrumbs Links',
              breadcrumbCurrent: 'Breadcrumb Active Page',
              content: 'Content Area',
              eyebrow: 'Eyebrow Text',
              title: 'Main Heading',
              titleEm: 'Title Italic Text (Second Line)',
              desc: 'Description Text',
              caption: 'Image Caption',
              article: 'Contact Card (Article Box)',
              initial: 'Initial Badge Circle (VS / X)',
              phone: 'Phone Number Link',
              email: 'Email Link',
              link: 'Direct Action Link',
              aside: 'Aside Left Column',
              steps: 'Steps Timeline Box',
              form: 'Form Container Box',
              formTitle: 'Form Main Title',
              label: 'Form Input Labels',
              input: 'Text Input Fields',
              select: 'Dropdown Select Fields',
              textarea: 'Textarea Message Field',
              button: 'Submit Button',
              note: 'Legal / Info Note',
              heading: 'Section Heading Container',
              grid: '4-Columns Grid Container',
              illustration: 'Number Badge / Icon',
              boxTitle: 'Feature Card Title',
              boxDesc: 'Feature Card Description'
            })[element] || element.replace(/([a-z])([A-Z])/g, '$1 $2')}</h4>
            <div className="theme-fields">
              {Array.from(new Set([...STYLE_FIELDS, 'textTransform', 'objectPosition'])).map(property => {
                const label = ({ color: 'Text Color', backgroundColor: 'Background Color', fontSize: 'Font Size', fontWeight: 'Font Weight', fontFamily: 'Font Family', textAlign: 'Text Align', textTransform: 'Text Transform', letterSpacing: 'Letter Spacing', lineHeight: 'Line Height', borderRadius: 'Border Radius', maxWidth: 'Max Width', objectFit: 'Object Fit', objectPosition: 'Object Position' })[property] || property.charAt(0).toUpperCase() + property.slice(1);
                const options = ({ textAlign: ['left', 'center', 'right', 'justify'], textTransform: ['none', 'uppercase', 'lowercase', 'capitalize'], objectFit: ['cover', 'contain', 'fill', 'none', 'scale-down'] })[property];
                const defVal = DEFAULT_THEMES[section.key]?.[element]?.[property] ?? '';
                const value = themes[section.key]?.[element]?.[property] ?? defVal;
                const change = e => setThemes(p => ({ ...p, [section.key]: { ...p[section.key], [element]: { ...p[section.key]?.[element], [property]: e.target.value } } }));
                return <label key={property}><span>{label}</span>{options ? <select value={value} onChange={change}><option value="">Existing theme</option>{!options.includes(value) && value && <option value={value}>{value}</option>}{options.map(option => <option key={option} value={option}>{option}</option>)}</select> : <input value={value} onChange={change} placeholder={defVal || "Existing theme"} />}</label>;
              })}
            </div>
          </div>)}
          <div className="flex items-center gap-4 mt-4">
            <button type="button" onClick={() => save(`${section.key}-theme`, themes[section.key] || {})} className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-5 py-2 rounded-lg disabled:opacity-50 text-sm shadow-sm transition">
              {saving === `${section.key}-theme` ? 'Enregistrement…' : 'Enregistrer le thème'}
            </button>
            <button type="button" onClick={() => resetTheme(section)} className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-5 py-2 rounded-lg disabled:opacity-50 text-sm transition">
              Réinitialiser le thème
            </button>
          </div>
        </fieldset>
      </div>
    </section>)}
    <style>{`
      .theme-editor{margin-top:28px;border-top:1px solid #e5e7eb;padding-top:24px;color:#334155}
      .theme-editor-title{font-size:15px;font-weight:600;margin:0 0 26px}
      .theme-editor-note{font-size:13px;color:#788396;margin:0 0 24px;line-height:1.6}
      .theme-editor fieldset{border:0;margin:0;padding:0;min-width:0}
      .theme-panel{background:#f8f9fb;border:1px solid #dfe3e9;border-radius:7px;padding:32px 16px;margin:0 0 22px}
      .theme-panel h4{font-size:13px;font-weight:500;margin:0 0 22px;color:#334155}
      .theme-fields{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 16px}
      .theme-fields label{display:block;min-width:0;font-size:12px;color:#788396}
      .theme-fields label>span{display:block;margin-bottom:9px}
      .theme-fields input,.theme-fields select{display:block;box-sizing:border-box;width:100%;height:46px;padding:10px 12px;border:1px solid #ced0c4;border-radius:0;background:#fcfcfa;font:inherit;font-size:14px;color:#404643}
      .theme-fields input:focus,.theme-fields select:focus{outline:2px solid #b6c6cf;outline-offset:1px}
      @media(max-width:900px){.theme-fields{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:540px){.theme-fields{grid-template-columns:1fr}}
    `}</style>
  </div>;
}
