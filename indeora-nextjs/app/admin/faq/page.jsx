'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Default Data Definitions
const DEFAULT_HERO = {
  breadcrumbHome: 'Accueil',
  breadcrumbText: 'Questions fréquentes',
  image: '/kerala-opt-1600.webp',
  imageAlt: 'Une barque dans les backwaters du Kerala',
  eyebrow: 'VOS QUESTIONS, NOS REPÈRES',
  title: 'Partir avec\nles idées claires.',
  desc: 'Voici les premières réponses pour préparer votre projet. Pour votre situation précise, échangeons directement.',
  caption: 'PRÉPARER EN TOUTE SÉRÉNITÉ'
};

const DEFAULT_QUESTIONS = [
  {
    q: 'Comment se construit mon voyage ?',
    a: 'Nous commençons par vos dates, votre durée, vos envies et votre budget. Nous préparons ensuite une proposition, puis l’ajustons avec vous.'
  },
  {
    q: 'Les circuits ont-ils des départs fixes ?',
    a: 'Les itinéraires présentés sont des propositions privées et personnalisables. Les dates se choisissent avec vous, selon les disponibilités.'
  },
  {
    q: 'Puis-je voyager avec des enfants ?',
    a: 'Oui. Nous adaptons les trajets, les visites et les pauses à l’âge des enfants et à vos habitudes.'
  },
  {
    q: 'Faut-il un guide francophone partout ?',
    a: 'Nous pouvons prévoir un accompagnement francophone selon les étapes et la formule retenue. Le devis précisera la langue et les journées concernées.'
  },
  {
    q: 'Qu’est-ce qui est inclus ?',
    a: 'Votre devis détaille les hébergements, les transports, les repas, les visites et les prestations incluses. Les exclusions sont précisées avant confirmation.'
  },
  {
    q: 'Les vols internationaux sont-ils compris ?',
    a: 'Ils ne sont inclus que si votre devis le prévoit explicitement. Partagez vos horaires avant de réserver afin d’ajuster le programme.'
  },
  {
    q: 'Puis-je choisir les hôtels ?',
    a: 'Nous proposons des adresses selon vos goûts et votre budget. La catégorie, le type de chambre et les disponibilités sont confirmés dans la proposition.'
  },
  {
    q: 'Comment obtenir un visa ?',
    a: 'Vérifiez votre éligibilité et les règles sur le site officiel indianvisaonline.gov.in. Les conditions dépendent de la nationalité et du type de visa.'
  },
  {
    q: 'Peut-on modifier le programme ?',
    a: 'Nous étudions les changements avec vous. Leur faisabilité et leur coût éventuel dépendent des prestations déjà réservées.'
  },
  {
    q: 'Comment vous contacter pendant le séjour ?',
    a: 'Les coordonnées d’assistance et les informations pratiques vous sont transmises avant le départ.'
  },
  {
    q: 'Les animaux seront-ils visibles en safari ?',
    a: 'Aucune observation n’est garantie. Les créneaux, les zones et les conditions de visite seront précisés selon les disponibilités.'
  },
  {
    q: 'Quel budget prévoir ?',
    a: 'Il dépend des dates, du nombre de voyageurs, des hébergements et des prestations. Nous préparons un devis adapté à votre projet.'
  }
];

const DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Votre histoire reste à écrire.',
  desc: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  btnText: 'PARLONS DE VOTRE VOYAGE',
  btnUrl: '/creer-mon-voyage',
  image: '',
  imageAlt: ''
};

const DEFAULT_SECOND_FAQ = {
  eyebrow: 'POUR AFFINER VOTRE PROJET',
  items: [
    {
      q: 'Peut-on adapter un itinéraire proposé ?',
      a: 'Oui. Durée, étapes et expériences sont discutées ensemble. Le programme et les prestations définitives figurent dans votre proposition.'
    },
    {
      q: 'Peut-on voyager avec de jeunes enfants ?',
      a: 'Nous adaptons les étapes à l’âge des enfants, au rythme de la famille et aux besoins que vous nous indiquez. Les activités et configurations de chambres se confirment avant réservation.'
    },
    {
      q: 'Un chauffeur parle-t-il forcément français ?',
      a: 'Non. Chauffeur et guide francophone sont des prestations distinctes. Le devis précise la langue et le rôle de chaque accompagnateur.'
    },
    {
      q: 'Peut-on réserver un voyage sans guide permanent ?',
      a: 'Oui. Nous pouvons associer chauffeur, visites guidées ponctuelles et journées libres selon le parcours.'
    },
    {
      q: 'Les vols internationaux sont-ils inclus ?',
      a: 'Seules les prestations expressément indiquées dans votre devis sont incluses. Nous précisons séparément le statut des vols internationaux et domestiques.'
    },
    {
      q: 'Les entrées des monuments sont-elles comprises ?',
      a: 'Votre devis indique les visites et les entrées incluses. Les dépenses personnelles et les activités facultatives sont également identifiées.'
    },
    {
      q: 'Comment choisir les hébergements ?',
      a: 'Nous discutons du confort, de l’atmosphère et de l’emplacement recherchés. Les établissements et catégories retenus sont présentés avant confirmation.'
    },
    {
      q: 'Peut-on prévoir des nuits supplémentaires ?',
      a: 'Oui, avant ou après le circuit, sous réserve de disponibilité. Nous ajustons les transferts et les prestations concernées.'
    },
    {
      q: 'Le Taj Mahal peut-il être visité tous les jours ?',
      a: 'Il est fermé aux visites touristiques le vendredi. Nous organisons l’étape à Agra en tenant compte de cette fermeture et des autres conditions d’accès.'
    },
    {
      q: 'Peut-on garantir de voir un tigre ?',
      a: 'Non. Les animaux sont sauvages et leur présence ne peut être garantie. Les safaris dépendent aussi des disponibilités et des règles du parc.'
    },
    {
      q: 'Comment intégrer une fête au voyage ?',
      a: 'Dites-nous la célébration qui vous attire. Nous vérifions les dates de l’année, les possibilités de visite et les hébergements, puis construisons un parcours autour.'
    },
    {
      q: 'Les dates des festivals sont-elles les mêmes chaque année ?',
      a: 'De nombreuses fêtes suivent des calendriers lunaires et changent de date. Les périodes présentées sont des repères ; les dates sont vérifiées avant réservation.'
    },
    {
      q: 'Peut-on voyager au Ladakh avec le même rythme qu’au Rajasthan ?',
      a: 'L’altitude demande une préparation différente et des temps d’acclimatation. Nous adaptons le parcours ; consultez un professionnel de santé pour les questions liées à votre situation.'
    },
    {
      q: 'Peut-on combiner le Nord et le Sud ?',
      a: 'Oui, si la durée et les liaisons permettent un rythme agréable. Nous discutons des vols intérieurs et du nombre d’étapes avant de proposer le programme.'
    },
    {
      q: 'Peut-on prévoir un séjour de yoga pour débutants ?',
      a: 'Nous recherchons une formule et des enseignants adaptés au niveau indiqué. Programme, langue des cours et prestations sont confirmés avant réservation.'
    },
    {
      q: 'Un séjour ayurvédique remplace-t-il un suivi médical ?',
      a: 'Non. Les questions de santé relèvent de professionnels qualifiés. Nous ne promettons pas de résultat médical et précisons la nature du séjour proposé.'
    },
    {
      q: 'Peut-on signaler une allergie alimentaire ?',
      a: 'Oui, dès le premier échange. Nous vérifions les possibilités avec les prestataires ; faites également le point avec un professionnel de santé pour votre préparation.'
    },
    {
      q: 'Est-il possible de faire un voyage principalement végétarien ?',
      a: 'Indiquez-nous vos préférences. Nous les transmettons aux prestataires et discutons des repas prévus au programme.'
    },
    {
      q: 'Comment connaître les temps de route ?',
      a: 'Nous vous expliquons les principales liaisons du parcours. Les durées restent indicatives et peuvent varier avec le trafic, les pauses et les conditions locales.'
    },
    {
      q: 'Comment envoyer ma demande ?',
      a: 'Le formulaire prépare un e-mail dans votre messagerie. Vous le relisez et l’envoyez vous-même. Une option permet aussi de copier le message si votre messagerie ne s’ouvre pas.'
    }
  ]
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

// THEMES
const DEFAULT_HERO_THEME = {
  section: { backgroundColor: '#123f35', borderRadius: '0px', margin: '-102px 0 0', width: '100%', padding: '0px', border: '0px', height: '560px' },
  image: { width: '100%', margin: '0px', height: '100%', padding: '0px', objectFit: 'cover', objectPosition: 'center' },
  eyebrow: { color: '#f6d398', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2px', lineHeight: '1.6', margin: '0 0 18px', padding: '0px' },
  title: { color: '#fff8e9', fontSize: '60px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-1.5px', lineHeight: '1.1', margin: '0 0 20px', padding: '0px' },
  desc: { color: '#fff8e9', fontFamily: "'DM Sans', sans-serif", lineHeight: '1.8', fontSize: '18px', textAlign: 'left', margin: '0px', padding: '0px' }
};

const DEFAULT_QUESTIONS_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '48px 7%', border: '0px', borderRadius: '0px', width: '100%', height: '' },
  summary: { color: '#123f35', fontSize: '23px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', padding: '24px 0' },
  answer: { color: '#424e46', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', lineHeight: '1.8', margin: '0 0 24px' }
};

const DEFAULT_CTA_THEME = {
  section: { backgroundColor: '#f0f1eb', margin: '0px', padding: '70px 7% 80px', border: '0px', borderRadius: '0px', width: '100%', textAlign: 'center' },
  eyebrow: { color: '#a8762e', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '2.5px', margin: '0 0 18px' },
  title: { color: '#123f35', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '1.2', margin: '0 0 20px' },
  desc: { color: '#424e46', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', lineHeight: '1.8', margin: '0 0 25px' },
  button: { backgroundColor: '#c59b27', color: '#ffffff', fontSize: '13px', fontWeight: '600', padding: '14px 28px', borderRadius: '4px' }
};

const DEFAULT_SECOND_FAQ_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '48px 7%', border: '0px', borderRadius: '0px', width: '100%', height: '' },
  eyebrow: { color: '#a8762e', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2.5px', margin: '0 0 20px' },
  summary: { color: '#123f35', fontSize: '23px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', padding: '24px 0' },
  answer: { color: '#424e46', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', lineHeight: '1.8', margin: '0 0 24px' }
};

const DEFAULT_WHY_THEME = {
  section: { backgroundColor: '#f0eee7', margin: '0px', padding: '48px 7%', border: '0px', borderRadius: '0px', width: '100%' },
  eyebrow: { color: '#a8762e', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 15px' },
  title: { color: '#123f35', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.16', margin: '0px' },
  link: { color: '#99533f', fontSize: '13px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', letterSpacing: '1px', lineHeight: '1.6', margin: '0px' },
  article: { backgroundColor: '#302e29', margin: '0px', padding: '25px 22px 28px', border: '1px solid #5e594f', borderRadius: '18px' },
  boxTitle: { color: '#fffaf0', fontSize: '26px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '1.25', margin: '17px 0 18px' },
  boxDesc: { color: '#e2ded6', fontSize: '15px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', lineHeight: '1.9', margin: '0px' }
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

export default function FaqAdminPage() {
  const [heroData, setHeroData] = useState(DEFAULT_HERO);
  const [heroTheme, setHeroTheme] = useState(DEFAULT_HERO_THEME);
  const [savingHero, setSavingHero] = useState(false);
  const [savingHeroTheme, setSavingHeroTheme] = useState(false);

  const [questionsData, setQuestionsData] = useState(DEFAULT_QUESTIONS);
  const [questionsTheme, setQuestionsTheme] = useState(DEFAULT_QUESTIONS_THEME);
  const [savingQuestions, setSavingQuestions] = useState(false);
  const [savingQuestionsTheme, setSavingQuestionsTheme] = useState(false);

  const [ctaData, setCtaData] = useState(DEFAULT_CTA);
  const [ctaTheme, setCtaTheme] = useState(DEFAULT_CTA_THEME);
  const [savingCta, setSavingCta] = useState(false);
  const [savingCtaTheme, setSavingCtaTheme] = useState(false);

  const [secondFaqData, setSecondFaqData] = useState(DEFAULT_SECOND_FAQ);
  const [secondFaqTheme, setSecondFaqTheme] = useState(DEFAULT_SECOND_FAQ_THEME);
  const [savingSecondFaq, setSavingSecondFaq] = useState(false);
  const [savingSecondFaqTheme, setSavingSecondFaqTheme] = useState(false);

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
        fetch('/api/admin/faq/hero').then(r => r.json()).catch(() => null),
        fetch('/api/admin/faq/hero-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/faq/questions').then(r => r.json()).catch(() => null),
        fetch('/api/admin/faq/questions-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/faq/cta').then(r => r.json()).catch(() => null),
        fetch('/api/admin/faq/cta-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/faq/second-faq').then(r => r.json()).catch(() => null),
        fetch('/api/admin/faq/second-faq-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/faq/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/faq/why-theme').then(r => r.json()).catch(() => null)
      ]);

      const [hero, heroTh, questions, questionsTh, cta, ctaTh, second, secondTh, why, whyTh] = results;

      if (hero?.data) setHeroData({ ...DEFAULT_HERO, ...hero.data });
      if (heroTh?.data) setHeroTheme(heroTh.data);

      if (questions?.data && Array.isArray(questions.data) && questions.data.length > 0) {
        setQuestionsData(questions.data);
      }
      if (questionsTh?.data) setQuestionsTheme(questionsTh.data);

      if (cta?.data) setCtaData({ ...DEFAULT_CTA, ...cta.data });
      if (ctaTh?.data) setCtaTheme(ctaTh.data);

      if (second?.data) {
        setSecondFaqData({
          eyebrow: second.data.eyebrow || DEFAULT_SECOND_FAQ.eyebrow,
          items: Array.isArray(second.data.items) && second.data.items.length > 0 ? second.data.items : (Array.isArray(second.data) ? second.data : DEFAULT_SECOND_FAQ.items)
        });
      }
      if (secondTh?.data) setSecondFaqTheme(secondTh.data);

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
      console.error('Error fetching FAQ settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveSection = async (endpoint, data, setSaving) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/faq/${endpoint}`, {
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
      const res = await fetch(`/api/admin/faq/${endpoint}`, {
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
            <span className="text-gray-900 font-medium">FAQ</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 font-serif">FAQ — Page Management</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez le contenu éditorial, les questions fréquentes et les blocs de la page /faq.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/faq"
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
          <span className="font-bold">✓</span> Les modifications ont été enregistrées avec succès et sont actives sur <code>/faq</code> !
        </div>
      )}

      <div className="space-y-12">
        {/* ======================================================== */}
        {/* 1. HERO SECTION */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 font-serif">1. Hero Section</h2>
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Image (Upload / URL)</label>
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
        {/* 2. PRINCIPAL FAQ (12 Questions) */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 font-serif">2. Questions Principales ({questionsData.length})</h2>
            <button
              type="button"
              onClick={() => setQuestionsData([...questionsData, { q: 'Nouvelle question', a: 'Réponse à la question...' }])}
              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold"
            >
              + Ajouter une question
            </button>
          </div>

          <div className="space-y-6 mb-6">
            {questionsData.map((item, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-500 uppercase">Question #{idx + 1}</span>
                  {questionsData.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setQuestionsData(questionsData.filter((_, i) => i !== idx))}
                      className="text-xs text-red-600 hover:underline"
                    >
                      Supprimer
                    </button>
                  )}
                </div>
                <div>
                  <input
                    type="text"
                    value={item.q}
                    onChange={e => {
                      const updated = [...questionsData];
                      updated[idx].q = e.target.value;
                      setQuestionsData(updated);
                    }}
                    placeholder="Question..."
                    className="w-full px-3 py-2 border rounded-lg text-sm bg-white font-medium"
                  />
                </div>
                <div>
                  <textarea
                    rows={2}
                    value={item.a}
                    onChange={e => {
                      const updated = [...questionsData];
                      updated[idx].a = e.target.value;
                      setQuestionsData(updated);
                    }}
                    placeholder="Réponse..."
                    className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-4 border-t mb-8">
            <button
              onClick={() => saveSection('questions', questionsData, setSavingQuestions)}
              disabled={savingQuestions}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingQuestions ? 'Enregistrement...' : 'Enregistrer Questions Content'}
            </button>
            <button
              onClick={() => resetSection('questions', DEFAULT_QUESTIONS, setQuestionsData, setSavingQuestions)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Questions
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4 font-serif">Questions Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_QUESTIONS_THEME).map(elem => (
              <ThemeControls
                key={elem}
                title={`Questions ${elem}`}
                value={{ ...DEFAULT_QUESTIONS_THEME[elem], ...(questionsTheme[elem] || {}) }}
                onChange={(f, v) => setQuestionsTheme({ ...questionsTheme, [elem]: { ...(questionsTheme[elem] || {}), [f]: v } })}
              />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button
              onClick={() => saveSection('questions-theme', questionsTheme, setSavingQuestionsTheme)}
              disabled={savingQuestionsTheme}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingQuestionsTheme ? 'Enregistrement...' : 'Enregistrer Questions Theme'}
            </button>
            <button
              onClick={() => resetSection('questions-theme', DEFAULT_QUESTIONS_THEME, setQuestionsTheme, setSavingQuestionsTheme)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Questions Theme
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 3. CTA SECTION */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 font-serif">3. Section Appel à l&apos;Action (CTA)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sur-titre (Eyebrow)</label>
              <input
                type="text"
                value={ctaData.eyebrow || ''}
                onChange={e => setCtaData({ ...ctaData, eyebrow: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image (Upload / URL - Optionnelle)</label>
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
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre de la section</label>
              <input
                type="text"
                value={ctaData.title || ''}
                onChange={e => setCtaData({ ...ctaData, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Lien Bouton (URL)</label>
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
        {/* 4. SECOND FAQ (Pour affiner votre projet) */}
        {/* ======================================================== */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 font-serif">4. Deuxième Section FAQ ({secondFaqData.items?.length || 0})</h2>
            <button
              type="button"
              onClick={() =>
                setSecondFaqData({
                  ...secondFaqData,
                  items: [...(secondFaqData.items || []), { q: 'Nouvelle question', a: 'Réponse...' }]
                })
              }
              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold"
            >
              + Ajouter une question
            </button>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Sur-titre (Eyebrow)</label>
            <input
              type="text"
              value={secondFaqData.eyebrow || ''}
              onChange={e => setSecondFaqData({ ...secondFaqData, eyebrow: e.target.value })}
              className="w-full md:w-1/2 px-3 py-2 border rounded-lg"
            />
          </div>

          <div className="space-y-6 mb-6">
            {(secondFaqData.items || []).map((item, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-500 uppercase">Question #{idx + 1}</span>
                  {secondFaqData.items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const updated = secondFaqData.items.filter((_, i) => i !== idx);
                        setSecondFaqData({ ...secondFaqData, items: updated });
                      }}
                      className="text-xs text-red-600 hover:underline"
                    >
                      Supprimer
                    </button>
                  )}
                </div>
                <div>
                  <input
                    type="text"
                    value={item.q}
                    onChange={e => {
                      const updated = [...secondFaqData.items];
                      updated[idx].q = e.target.value;
                      setSecondFaqData({ ...secondFaqData, items: updated });
                    }}
                    placeholder="Question..."
                    className="w-full px-3 py-2 border rounded-lg text-sm bg-white font-medium"
                  />
                </div>
                <div>
                  <textarea
                    rows={2}
                    value={item.a}
                    onChange={e => {
                      const updated = [...secondFaqData.items];
                      updated[idx].a = e.target.value;
                      setSecondFaqData({ ...secondFaqData, items: updated });
                    }}
                    placeholder="Réponse..."
                    className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-4 border-t mb-8">
            <button
              onClick={() => saveSection('second-faq', secondFaqData, setSavingSecondFaq)}
              disabled={savingSecondFaq}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingSecondFaq ? 'Enregistrement...' : 'Enregistrer Deuxième FAQ Content'}
            </button>
            <button
              onClick={() => resetSection('second-faq', DEFAULT_SECOND_FAQ, setSecondFaqData, setSavingSecondFaq)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Deuxième FAQ
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4 font-serif">Deuxième FAQ Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_SECOND_FAQ_THEME).map(elem => (
              <ThemeControls
                key={elem}
                title={`Deuxième FAQ ${elem}`}
                value={{ ...DEFAULT_SECOND_FAQ_THEME[elem], ...(secondFaqTheme[elem] || {}) }}
                onChange={(f, v) => setSecondFaqTheme({ ...secondFaqTheme, [elem]: { ...(secondFaqTheme[elem] || {}), [f]: v } })}
              />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button
              onClick={() => saveSection('second-faq-theme', secondFaqTheme, setSavingSecondFaqTheme)}
              disabled={savingSecondFaqTheme}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
            >
              {savingSecondFaqTheme ? 'Enregistrement...' : 'Enregistrer Deuxième FAQ Theme'}
            </button>
            <button
              onClick={() => resetSection('second-faq-theme', DEFAULT_SECOND_FAQ_THEME, setSecondFaqTheme, setSavingSecondFaqTheme)}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm"
            >
              Réinitialiser Deuxième FAQ Theme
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

