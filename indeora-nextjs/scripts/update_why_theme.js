import Setting from '../backend/models/Setting.js';

async function run() {
  const newWhyTheme = {
    section: {
      backgroundColor: 'transparent',
      margin: '0px',
      padding: '48px 7%',
      border: '0px',
      borderRadius: '0px',
      width: '100%',
      height: '',
      gap: '0px'
    },
    heading: {
      backgroundColor: 'transparent',
      margin: '0 0 30px',
      padding: '0px',
      width: '100%',
      maxWidth: ''
    },
    eyebrow: {
      color: '#a8762e',
      backgroundColor: '',
      fontSize: '11px',
      fontWeight: '400',
      fontFamily: "'DM Sans', sans-serif",
      textAlign: 'left',
      textTransform: 'uppercase',
      letterSpacing: '2.5px',
      lineHeight: '1.6',
      margin: '0 0 25px',
      padding: '0px'
    },
    title: {
      color: '#123f35',
      backgroundColor: '',
      fontSize: '43px',
      fontWeight: '400',
      fontFamily: "'Playfair Display', serif",
      textAlign: 'left',
      textTransform: 'none',
      letterSpacing: 'normal',
      lineHeight: '1.16',
      margin: '0px',
      padding: '0px'
    },
    titleEm: {
      color: '#123f35',
      fontStyle: 'italic',
      fontWeight: '400'
    },
    link: {
      color: '#99533f',
      backgroundColor: '',
      fontSize: '11px',
      fontWeight: '400',
      fontFamily: "'DM Sans', sans-serif",
      textAlign: 'left',
      textTransform: 'none',
      letterSpacing: '1.8px',
      lineHeight: '1.6',
      margin: '0px',
      padding: '0 0 8px'
    },
    grid: {
      backgroundColor: 'transparent',
      margin: '0px',
      padding: '0px',
      gap: '22px'
    },
    article: {
      backgroundColor: '#303637',
      margin: '0px',
      padding: '28px 24px 32px',
      border: '1px solid #4a5051',
      borderRadius: '16px'
    },
    illustration: {
      width: '80px',
      height: '74px',
      margin: '0 auto 16px',
      padding: '0px',
      borderRadius: '0px'
    },
    boxTitle: {
      color: '#ffffff',
      backgroundColor: '',
      fontSize: '22px',
      fontWeight: '400',
      fontFamily: "'Playfair Display', serif",
      textAlign: 'center',
      textTransform: 'none',
      letterSpacing: 'normal',
      lineHeight: '1.3',
      margin: '0 0 12px',
      padding: '0px'
    },
    boxDesc: {
      color: '#e2ded6',
      backgroundColor: '',
      fontSize: '14px',
      fontWeight: '400',
      fontFamily: "'DM Sans', sans-serif",
      textAlign: 'center',
      textTransform: 'none',
      letterSpacing: 'normal',
      lineHeight: '1.75',
      margin: '0px',
      padding: '0px'
    }
  };

  await Setting.update('page_inde_du_nord_theme_why', newWhyTheme);
  console.log('Successfully updated page_inde_du_nord_theme_why in database!');
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
