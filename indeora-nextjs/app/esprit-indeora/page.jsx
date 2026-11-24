import Content from '../../content/pages/esprit-indeora.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import EspritIndeoraModel from '../../backend/models/EspritIndeora.js';

export const metadata = pageMetadata('esprit-indeora');
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Page() {
  let heroData = null;
  let heroTheme = null;
  let postageData = null;
  let postageTheme = null;
  let navLinks = null;
  let navTheme = null;
  let storiesData = null;
  let storiesTheme = null;
  let ctaData = null;
  let ctaTheme = null;
  let whyData = null;
  let whyTheme = null;

  try {
    const settingsMap = await EspritIndeoraModel.getAllPageSettings();

    heroData = settingsMap['page_esprit_indeora_hero'] || null;
    heroTheme = settingsMap['page_esprit_indeora_theme_hero'] || null;
    postageData = settingsMap['page_esprit_indeora_postage'] || null;
    postageTheme = settingsMap['page_esprit_indeora_theme_postage'] || null;
    navLinks = settingsMap['page_esprit_indeora_nav'] || null;
    navTheme = settingsMap['page_esprit_indeora_theme_nav'] || null;
    storiesData = settingsMap['page_esprit_indeora_stories'] || null;
    storiesTheme = settingsMap['page_esprit_indeora_theme_stories'] || null;
    ctaData = settingsMap['page_esprit_indeora_cta'] || null;
    ctaTheme = settingsMap['page_esprit_indeora_theme_cta'] || null;
    whyData = settingsMap['page_esprit_indeora_why'] || null;
    whyTheme = settingsMap['page_esprit_indeora_theme_why'] || null;
  } catch (err) {
    console.error('Error fetching esprit-indeora settings in Page:', err);
  }

  return (
    <SitePage pageKey="esprit-indeora">
      <Content
        heroData={heroData}
        heroTheme={heroTheme}
        postageData={postageData}
        postageTheme={postageTheme}
        navLinks={navLinks}
        navTheme={navTheme}
        storiesData={storiesData}
        storiesTheme={storiesTheme}
        ctaData={ctaData}
        ctaTheme={ctaTheme}
        whyData={whyData}
        whyTheme={whyTheme}
      />
    </SitePage>
  );
}
