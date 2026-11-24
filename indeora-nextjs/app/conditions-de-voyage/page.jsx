import Content from '../../content/pages/conditions-de-voyage.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import ConditionsDeVoyageModel from '../../backend/models/ConditionsDeVoyage.js';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const metadata = pageMetadata('conditions-de-voyage');

export default async function Page() {
  let settings = {};
  try {
    settings = await ConditionsDeVoyageModel.getAllPageSettings();
  } catch (err) {
    console.error('Failed to load conditions-de-voyage settings:', err);
  }

  const openingData = settings['page_conditions_de_voyage_opening'] || null;
  const openingTheme = settings['page_conditions_de_voyage_theme_opening'] || null;

  const navData = settings['page_conditions_de_voyage_nav'] || null;
  const navTheme = settings['page_conditions_de_voyage_theme_nav'] || null;

  const chaptersData = settings['page_conditions_de_voyage_chapters'] || null;
  const chaptersTheme = settings['page_conditions_de_voyage_theme_chapters'] || null;

  const ctaData = settings['page_conditions_de_voyage_cta'] || null;
  const ctaTheme = settings['page_conditions_de_voyage_theme_cta'] || null;

  const whyData = settings['page_conditions_de_voyage_why'] || null;
  const whyTheme = settings['page_conditions_de_voyage_theme_why'] || null;

  return (
    <SitePage pageKey="conditions-de-voyage">
      <Content
        openingData={openingData}
        openingTheme={openingTheme}
        navData={navData}
        navTheme={navTheme}
        chaptersData={chaptersData}
        chaptersTheme={chaptersTheme}
        ctaData={ctaData}
        ctaTheme={ctaTheme}
        whyData={whyData}
        whyTheme={whyTheme}
      />
    </SitePage>
  );
}
