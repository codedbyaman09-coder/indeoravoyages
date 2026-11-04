import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/inde-du-sud/page";
import IndeDuSudModel from '../../backend/models/IndeDuSud.js';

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
    const settingsMap = await IndeDuSudModel.getAllPageSettings();

    heroData = settingsMap['page_inde_du_sud_hero'] || null;
    heroTheme = settingsMap['page_inde_du_sud_theme_hero'] || null;
    postageData = settingsMap['page_inde_du_sud_postage'] || null;
    postageTheme = settingsMap['page_inde_du_sud_theme_postage'] || null;
    navLinks = settingsMap['page_inde_du_sud_nav'] || null;
    navTheme = settingsMap['page_inde_du_sud_theme_nav'] || null;
    regionData = settingsMap['page_inde_du_sud_region'] || null;
    regionTheme = settingsMap['page_inde_du_sud_theme_region'] || null;
    geographieData = settingsMap['page_inde_du_sud_geographie'] || null;
    geographieTheme = settingsMap['page_inde_du_sud_theme_geographie'] || null;
    histoireData = settingsMap['page_inde_du_sud_histoire'] || null;
    histoireTheme = settingsMap['page_inde_du_sud_theme_histoire'] || null;
    lieuxData = settingsMap['page_inde_du_sud_lieux'] || null;
    lieuxTheme = settingsMap['page_inde_du_sud_theme_lieux'] || null;
    tripsHeaderData = settingsMap['page_inde_du_sud_trips_header'] || null;
    tripsHeaderTheme = settingsMap['page_inde_du_sud_theme_trips_header'] || null;
    saveursData = settingsMap['page_inde_du_sud_saveurs'] || null;
    saveursTheme = settingsMap['page_inde_du_sud_theme_saveurs'] || null;
    vieLocaleData = settingsMap['page_inde_du_sud_vie_locale'] || null;
    vieLocaleTheme = settingsMap['page_inde_du_sud_theme_vie_locale'] || null;
    preparerData = settingsMap['page_inde_du_sud_preparer'] || null;
    preparerTheme = settingsMap['page_inde_du_sud_theme_preparer'] || null;
    reperesData = settingsMap['page_inde_du_sud_reperes'] || null;
    reperesTheme = settingsMap['page_inde_du_sud_theme_reperes'] || null;
    cardsData = settingsMap['page_inde_du_sud_cards'] || null;
    cardsTheme = settingsMap['page_inde_du_sud_theme_cards'] || null;
    ctaData = settingsMap['page_inde_du_sud_cta'] || null;
    ctaTheme = settingsMap['page_inde_du_sud_theme_cta'] || null;
    whyData = settingsMap['page_inde_du_sud_why'] || null;
    whyTheme = settingsMap['page_inde_du_sud_theme_why'] || null;
  } catch (e) {
    console.error("Error fetching inde-du-sud settings from Model:", e);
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
