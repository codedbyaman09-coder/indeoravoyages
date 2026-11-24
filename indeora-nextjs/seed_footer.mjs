import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '1234',
  database: process.env.DB_NAME || 'indeora_db',
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0
});

const footerSettings = {
  "footer_main": {
    "title": "Votre passage vers l'Inde",
    "description": "Voyages sur mesure en Inde,\nimaginés par une équipe locale\nfrancophone.",
    "logo": "/indeora-logo.png",
    "logo_alt": "Indeora Voyages · Voyage autrement",
    "logo_link": "/",
    "socials": [
      {
        "name": "Facebook",
        "icon": "/brand-facebook.svg",
        "url": "https://www.facebook.com/media/set/?vanity=indeoravoyages&set=a.2006487319457629",
        "aria_label": "Indeora Voyages sur Facebook"
      },
      {
        "name": "Instagram",
        "icon": "/brand-instagram.svg",
        "url": "https://www.instagram.com/indeoravoyages/",
        "aria_label": "Indeora Voyages sur Instagram"
      }
    ]
  },
  "footer_col_explore": {
    "title": "Explorer",
    "links": [
      { "label": "Nos destinations", "url": "/destinations" },
      { "label": "La collection", "url": "/voyages" },
      { "label": "Inspirations & festivals", "url": "/inspirations" },
      { "label": "Voyage sur mesure", "url": "/voyage-sur-mesure" },
      { "label": "Yoga & Ayurveda", "url": "/yoga-ayurveda" },
      { "label": "L'esprit Indeora", "url": "/esprit-indeora" }
    ]
  },
  "footer_col_prepare": {
    "title": "Préparer votre voyage",
    "links": [
      { "label": "Qui sommes-nous ?", "url": "/a-propos" },
      { "label": "Notre façon de voyager", "url": "/experiences" },
      { "label": "Conseils pratiques", "url": "/conseils-pratiques" },
      { "label": "Conditions de voyage", "url": "/conditions-de-voyage" },
      { "label": "Questions fréquentes", "url": "/faq" },
      { "label": "Toutes les pages", "url": "/plan-du-site" }
    ]
  },
  "footer_col_contact": {
    "title": "Parlons de votre projet",
    "country_label": "France & Inde",
    "subtext": "Des échanges en français,\nune équipe sur le terrain.",
    "action_text": "ÉCRIRE À NOTRE ÉQUIPE",
    "action_url": "mailto:bonjour@indeoravoyages.com",
    "main_email": "bonjour@indeoravoyages.com",
    "contacts": [
      {
        "name": "Vishnu · Inde",
        "phone": "+91 93514 21959",
        "url": "https://wa.me/919351421959"
      },
      {
        "name": "Xavier · France",
        "phone": "+33 7 54 37 66 40",
        "url": "https://wa.me/33754376640"
      }
    ],
    "secondary_email": "xavier@indeoravoyages.com"
  },
  "footer_badges": {
    "items": [
      { "image": "/logo-tids.png", "alt": "IATA TIDS", "link": "" },
      { "image": "/logo-msme.png", "alt": "MSME", "link": "" },
      { "image": "/logo-startup.png", "alt": "Startup India", "link": "" }
    ],
    "back_to_top_text": "Retour en haut"
  },
  "footer_bottom": {
    "copyright": "© 2026 Indeora Voyages Private Limited · Tous droits réservés",
    "domain_name": "indeoravoyages.com",
    "domain_url": "https://www.indeoravoyages.com",
    "language": "FR · Français",
    "links": [
      { "label": "Plan du site", "url": "/plan-du-site", "is_button": false },
      { "label": "Conditions de vente", "url": "/conditions-de-voyage", "is_button": false },
      { "label": "Cookies", "url": "/cookies", "is_button": false },
      { "label": "Mentions légales & CGU", "url": "/mentions-legales-cgu", "is_button": false },
      { "label": "Préférences cookies", "url": "", "is_button": true }
    ],
    "credits_title": "Crédits photographiques",
    "credits_paragraphs": [
      "Portraits, visuels yoga et carte : repris du site Indeora Voyages fourni comme référence. Visuels illustratifs pour les séjours de bien-être.",
      "Photographies additionnelles recadrées : Ladakh, Siddharthguj, CC BY 3.0 ; Varanasi, neverbutterfly, CC BY 2.0 ; Holi, Imghosh anjan, CC BY-SA 4.0.",
      "Visuels de référence extraits de la capture et de l'enregistrement fournis. Taj Mahal : Rangan Datta Wiki, CC BY-SA 4.0. Jaipur : Chainwit., CC BY-SA 4.0. Kerala : Vyacheslav Argenberg, CC BY 4.0. Cadrages adaptés."
    ]
  },
  "footer_theme": {
    "background_color": "#302e29",
    "heading_color": "#e8c99b",
    "text_color": "#d1cec7",
    "link_hover_color": "#c9923b",
    "font_size": "14px",
    "padding": "80px 24px 40px"
  }
};

async function seedFooter() {
  console.log('Seeding footer settings into MySQL...');
  for (const [key, value] of Object.entries(footerSettings)) {
    const valStr = typeof value === 'object' ? JSON.stringify(value) : value;
    await pool.execute(
      'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
      [key, valStr, valStr]
    );
    console.log(`✓ Seeded ${key}`);
  }
  console.log('Footer seeding completed successfully.');
  await pool.end();
}

seedFooter().catch((err) => {
  console.error('Seeding error:', err);
  process.exit(1);
});

