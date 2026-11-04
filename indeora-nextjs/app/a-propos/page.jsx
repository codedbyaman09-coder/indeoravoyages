import Content from '../../content/pages/a-propos.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import AProposModel from '../../backend/models/APropos.js';

export const metadata = pageMetadata('a-propos');
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Page() {
  let heroData = null;
  let heroTheme = null;
  let postageData = null;
  let postageTheme = null;
  let navLinks = null;
  let navTheme = null;
  let regionData = null;
  let regionTheme = null;
  let geographieData = null;
  let geographieTheme = null;
  let histoireData = null;
  let histoireTheme = null;
  let lieuxData = null;
  let lieuxTheme = null;
  let tripsHeaderData = null;
  let tripsHeaderTheme = null;
  let saveursData = null;
  let saveursTheme = null;
  let vieLocaleData = null;
  let vieLocaleTheme = null;
  let preparerData = null;
  let preparerTheme = null;
  let reperesData = null;
  let reperesTheme = null;
  let cardsData = null;
  let cardsTheme = null;
  let ctaData = null;
  let ctaTheme = null;
  let whyData = null;
  let whyTheme = null;

  try {
    const settingsMap = await AProposModel.getAllPageSettings();

    heroData = settingsMap['page_a_propos_hero'] || null;
    heroTheme = settingsMap['page_a_propos_theme_hero'] || null;
    postageData = settingsMap['page_a_propos_postage'] || null;
    postageTheme = settingsMap['page_a_propos_theme_postage'] || null;
    navLinks = settingsMap['page_a_propos_nav'] || null;
    navTheme = settingsMap['page_a_propos_theme_nav'] || null;
    regionData = settingsMap['page_a_propos_region'] || null;
    regionTheme = settingsMap['page_a_propos_theme_region'] || null;
    geographieData = settingsMap['page_a_propos_geographie'] || null;
    geographieTheme = settingsMap['page_a_propos_theme_geographie'] || null;
    histoireData = settingsMap['page_a_propos_histoire'] || null;
    histoireTheme = settingsMap['page_a_propos_theme_histoire'] || null;
    lieuxData = settingsMap['page_a_propos_lieux'] || null;
    lieuxTheme = settingsMap['page_a_propos_theme_lieux'] || null;
    tripsHeaderData = settingsMap['page_a_propos_trips_header'] || null;
    tripsHeaderTheme = settingsMap['page_a_propos_theme_trips_header'] || null;
    saveursData = settingsMap['page_a_propos_saveurs'] || null;
    saveursTheme = settingsMap['page_a_propos_theme_saveurs'] || null;
    vieLocaleData = settingsMap['page_a_propos_vie_locale'] || null;
    vieLocaleTheme = settingsMap['page_a_propos_theme_vie_locale'] || null;
    preparerData = settingsMap['page_a_propos_preparer'] || null;
    preparerTheme = settingsMap['page_a_propos_theme_preparer'] || null;
    reperesData = settingsMap['page_a_propos_reperes'] || null;
    reperesTheme = settingsMap['page_a_propos_theme_reperes'] || null;
    cardsData = settingsMap['page_a_propos_cards'] || null;
    cardsTheme = settingsMap['page_a_propos_theme_cards'] || null;
    ctaData = settingsMap['page_a_propos_cta'] || null;
    ctaTheme = settingsMap['page_a_propos_theme_cta'] || null;
    whyData = settingsMap['page_a_propos_why'] || null;
    whyTheme = settingsMap['page_a_propos_theme_why'] || null;
  } catch (err) {
    console.error('Error fetching a-propos settings in Page:', err);
  }

  return (
    <SitePage pageKey="a-propos">
      <Content
        heroData={heroData}
        heroTheme={heroTheme}
        postageData={postageData}
        postageTheme={postageTheme}
        navLinks={navLinks}
        navTheme={navTheme}
        regionData={regionData}
        regionTheme={regionTheme}
        geographieData={geographieData}
        geographieTheme={geographieTheme}
        histoireData={histoireData}
        histoireTheme={histoireTheme}
        lieuxData={lieuxData}
        lieuxTheme={lieuxTheme}
        tripsHeaderData={tripsHeaderData}
        tripsHeaderTheme={tripsHeaderTheme}
        saveursData={saveursData}
        saveursTheme={saveursTheme}
        vieLocaleData={vieLocaleData}
        vieLocaleTheme={vieLocaleTheme}
        preparerData={preparerData}
        preparerTheme={preparerTheme}
        reperesData={reperesData}
        reperesTheme={reperesTheme}
        cardsData={cardsData}
        cardsTheme={cardsTheme}
        ctaData={ctaData}
        ctaTheme={ctaTheme}
        whyData={whyData}
        whyTheme={whyTheme}
      />
    </SitePage>
  );
}

