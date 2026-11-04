import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/himalaya-ladakh/page";
import HimalayaLadakhModel from '../../backend/models/HimalayaLadakh.js';

export const metadata = contentMetadata;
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
    const settingsMap = await HimalayaLadakhModel.getAllPageSettings();

    heroData = settingsMap['page_himalaya_ladakh_hero'] || null;
    heroTheme = settingsMap['page_himalaya_ladakh_theme_hero'] || null;
    postageData = settingsMap['page_himalaya_ladakh_postage'] || null;
    postageTheme = settingsMap['page_himalaya_ladakh_theme_postage'] || null;
    navLinks = settingsMap['page_himalaya_ladakh_nav'] || null;
    navTheme = settingsMap['page_himalaya_ladakh_theme_nav'] || null;
    regionData = settingsMap['page_himalaya_ladakh_region'] || null;
    regionTheme = settingsMap['page_himalaya_ladakh_theme_region'] || null;
    geographieData = settingsMap['page_himalaya_ladakh_geographie'] || null;
    geographieTheme = settingsMap['page_himalaya_ladakh_theme_geographie'] || null;
    histoireData = settingsMap['page_himalaya_ladakh_histoire'] || null;
    histoireTheme = settingsMap['page_himalaya_ladakh_theme_histoire'] || null;
    lieuxData = settingsMap['page_himalaya_ladakh_lieux'] || null;
    lieuxTheme = settingsMap['page_himalaya_ladakh_theme_lieux'] || null;
    tripsHeaderData = settingsMap['page_himalaya_ladakh_trips_header'] || null;
    tripsHeaderTheme = settingsMap['page_himalaya_ladakh_theme_trips_header'] || null;
    saveursData = settingsMap['page_himalaya_ladakh_saveurs'] || null;
    saveursTheme = settingsMap['page_himalaya_ladakh_theme_saveurs'] || null;
    vieLocaleData = settingsMap['page_himalaya_ladakh_vie_locale'] || null;
    vieLocaleTheme = settingsMap['page_himalaya_ladakh_theme_vie_locale'] || null;
    preparerData = settingsMap['page_himalaya_ladakh_preparer'] || null;
    preparerTheme = settingsMap['page_himalaya_ladakh_theme_preparer'] || null;
    reperesData = settingsMap['page_himalaya_ladakh_reperes'] || null;
    reperesTheme = settingsMap['page_himalaya_ladakh_theme_reperes'] || null;
    cardsData = settingsMap['page_himalaya_ladakh_cards'] || null;
    cardsTheme = settingsMap['page_himalaya_ladakh_theme_cards'] || null;
    ctaData = settingsMap['page_himalaya_ladakh_cta'] || null;
    ctaTheme = settingsMap['page_himalaya_ladakh_theme_cta'] || null;
    whyData = settingsMap['page_himalaya_ladakh_why'] || null;
    whyTheme = settingsMap['page_himalaya_ladakh_theme_why'] || null;
  } catch (e) {
    console.error("Error fetching himalaya-ladakh settings from Model:", e);
  }

  return (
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
  );
}
