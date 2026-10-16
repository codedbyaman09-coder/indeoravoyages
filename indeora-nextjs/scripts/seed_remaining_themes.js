import Setting from '../backend/models/Setting.js';

const lecture1 = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const tripsHeader = {
  section: { backgroundColor: 'transparent', margin: '0px', padding: '48px 7%', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '0px' },
  heading: { backgroundColor: 'transparent', margin: '0 0 30px', padding: '0px', width: '100%', maxWidth: '' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '43px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.16', margin: '0px', padding: '0px' }
};

const singleCard = {
  card: { backgroundColor: '#f2f1ec', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px', width: '100%', maxWidth: 'none', height: 'auto' },
  image: { width: '100%', height: '300px', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '19px 0 23px' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '10px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: 'normal', lineHeight: '1.6', margin: '0 0 11px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '29px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 14px', padding: '0px' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.75', margin: '14px 0 18px', padding: '0px' },
  link: { color: '#99533f', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0px', padding: '0 0 8px' }
};
const cards = [ { ...singleCard }, { ...singleCard } ];

const saveurs = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  heading: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  photo: { margin: '22px 0 0', padding: '0px', width: '100%', maxWidth: '' },
  image: { width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  caption: { color: '#69716b', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.65', margin: '0px', padding: '10px 0 0' },
  creditLink: { color: '#69716b', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '5px 0' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const vieLocale = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  heading: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  photo1: { margin: '22px 0 0', padding: '0px', width: '100%', maxWidth: '' },
  image1: { width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  caption1: { color: '#69716b', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.65', margin: '0px', padding: '10px 0 0' },
  photo2: { margin: '22px 0 0', padding: '0px', width: '100%', maxWidth: '' },
  image2: { width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  caption2: { color: '#69716b', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.65', margin: '0px', padding: '10px 0 0' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const preparer = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const reperes = {
  section: { backgroundColor: '#f5f6f3', margin: '0px', padding: '30px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  title: { color: '#303637', backgroundColor: '', fontSize: '28px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  nav: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px', width: '100%', gap: '8px 20px' },
  link: { color: '#4d5754', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '10px 0' }
};

const lecture2 = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const cta = {
  section: { backgroundColor: '#e8eadc', margin: '0px', padding: '45px 7%', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '0px' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '43px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 20px', padding: '0px' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.75', margin: '18px 0 25px', padding: '0px' },
  button: { color: '#ffffff', backgroundColor: '#a8762e', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '15px 27px', border: '0px', borderRadius: '0px', width: 'auto', height: 'auto' }
};

const why = {
  section: { backgroundColor: 'transparent', margin: '0px', padding: '48px 7%', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '0px' },
  heading: { backgroundColor: 'transparent', margin: '0 0 30px', padding: '0px', width: '100%', maxWidth: '' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '43px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.16', margin: '0px', padding: '0px' },
  titleEm: { color: '#123f35', fontStyle: 'italic', fontWeight: '400' },
  link: { color: '#99533f', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0px', padding: '0 0 8px' },
  grid: { backgroundColor: 'transparent', margin: '0px', padding: '0px', gap: '30px' },
  article: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px' },
  illustration: { width: '80px', height: '74px', margin: '0 0 16px', padding: '0px', borderRadius: '0px' },
  boxTitle: { color: '#123f35', backgroundColor: '', fontSize: '21px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.3', margin: '0 0 10px', padding: '0px' },
  boxDesc: { color: '#424e46', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.75', margin: '0px', padding: '0px' }
};

const toUpdate = {
  page_inde_du_nord_theme_lecture1: lecture1,
  page_inde_du_nord_theme_trips_header: tripsHeader,
  page_inde_du_nord_theme_cards: cards,
  page_inde_du_nord_theme_saveurs: saveurs,
  page_inde_du_nord_theme_vie_locale: vieLocale,
  page_inde_du_nord_theme_preparer: preparer,
  page_inde_du_nord_theme_reperes: reperes,
  page_inde_du_nord_theme_lecture2: lecture2,
  page_inde_du_nord_theme_cta: cta,
  page_inde_du_nord_theme_why: why
};

async function run() {
  for (const [key, val] of Object.entries(toUpdate)) {
    await Setting.update(key, val);
    console.log('Updated:', key);
  }
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
