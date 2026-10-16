import Setting from '../backend/models/Setting.js';

const cardTheme = {
  card: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px', width: '100%', maxWidth: 'none', height: 'auto' },
  image: { width: '100%', height: '300px', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '19px 0 23px', borderBottom: '1px solid #d8d5c9' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: 'normal', lineHeight: '1.6', margin: '0 0 11px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '29px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 14px', padding: '0px' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.75', margin: '14px 0 18px', padding: '0px' },
  link: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0px', padding: '0 0 8px' }
};

const cards = [ { ...cardTheme }, { ...cardTheme } ];

async function updateCards() {
  await Setting.update('page_inde_du_nord_theme_cards', cards);
  console.log('Successfully updated cards theme in DB to match pic 1 (transparent background, exact styling)');
  process.exit(0);
}

updateCards().catch(err => {
  console.error(err);
  process.exit(1);
});
