import Setting from '../backend/models/Setting.js';

async function run() {
  const newCtaTheme = {
    section: {
      backgroundColor: '#ffffff',
      margin: '0px',
      padding: '70px 7% 80px',
      border: '0px',
      borderRadius: '0px',
      width: '100%',
      height: '',
      gap: '0px'
    },
    eyebrow: {
      color: '#a8762e',
      backgroundColor: '',
      fontSize: '11px',
      fontWeight: '400',
      fontFamily: "'DM Sans', sans-serif",
      textAlign: 'center',
      textTransform: 'uppercase',
      letterSpacing: '2.5px',
      lineHeight: '1.6',
      margin: '0 0 25px',
      padding: '0px'
    },
    title: {
      color: '#193e35',
      backgroundColor: '',
      fontSize: '48px',
      fontWeight: '400',
      fontFamily: "'Playfair Display', serif",
      textAlign: 'center',
      textTransform: 'none',
      letterSpacing: '-0.5px',
      lineHeight: '1.2',
      margin: '0 0 20px',
      padding: '0px'
    },
    desc: {
      color: '#424a46',
      backgroundColor: '',
      fontSize: '16px',
      fontWeight: '400',
      fontFamily: "'DM Sans', sans-serif",
      textAlign: 'center',
      textTransform: 'none',
      letterSpacing: 'normal',
      lineHeight: '1.75',
      margin: '18px 0 25px',
      padding: '0px'
    },
    button: {
      color: '#193e35',
      backgroundColor: '#c5a059',
      fontSize: '13px',
      fontWeight: '500',
      fontFamily: "'DM Sans', sans-serif",
      textAlign: 'center',
      textTransform: 'none',
      letterSpacing: 'normal',
      lineHeight: '1.6',
      margin: '0px',
      padding: '14px 28px',
      border: '0px',
      borderRadius: '0px',
      width: 'auto',
      height: 'auto'
    }
  };

  await Setting.update('page_inde_du_nord_theme_cta', newCtaTheme);
  console.log('Successfully updated page_inde_du_nord_theme_cta in database!');
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
