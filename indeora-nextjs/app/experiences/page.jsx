import Content from '../../content/pages/experiences.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import ExperiencesModel from '../../backend/models/Experiences.js';

export const metadata = pageMetadata('experiences');
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Page() {
  let heroData = null;
  let heroTheme = null;
  let postageData = null;
  let postageTheme = null;
  let cardsData = null;
  let cardsTheme = null;
  let ctaData = null;
  let ctaTheme = null;
  let whyData = null;
  let whyTheme = null;

  try {
    const settingsMap = await ExperiencesModel.getAllPageSettings();

    heroData = settingsMap['page_experiences_hero'] || null;
    heroTheme = settingsMap['page_experiences_theme_hero'] || null;
    postageData = settingsMap['page_experiences_postage'] || null;
    postageTheme = settingsMap['page_experiences_theme_postage'] || null;
    cardsData = settingsMap['page_experiences_cards'] || null;
    cardsTheme = settingsMap['page_experiences_theme_cards'] || null;
    ctaData = settingsMap['page_experiences_cta'] || null;
    ctaTheme = settingsMap['page_experiences_theme_cta'] || null;
    whyData = settingsMap['page_experiences_why'] || null;
    whyTheme = settingsMap['page_experiences_theme_why'] || null;
  } catch (err) {
    console.error('Error fetching experiences settings in Page:', err);
  }

  return (
    <SitePage pageKey="experiences">
      <Content
        heroData={heroData}
        heroTheme={heroTheme}
        postageData={postageData}
        postageTheme={postageTheme}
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
