import Content from '../../content/pages/conseils-pratiques.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import ConseilsPratiquesModel from '../../backend/models/ConseilsPratiques.js';

export const metadata = pageMetadata('conseils-pratiques');
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Page() {
  let heroData = null;
  let heroTheme = null;
  let postageData = null;
  let postageTheme = null;
  let navLinks = null;
  let navTheme = null;
  let chaptersData = null;
  let chaptersTheme = null;
  let nextData = null;
  let nextTheme = null;
  let whyData = null;
  let whyTheme = null;

  try {
    const settingsMap = await ConseilsPratiquesModel.getAllPageSettings();

    heroData = settingsMap['page_conseils_pratiques_hero'] || null;
    heroTheme = settingsMap['page_conseils_pratiques_theme_hero'] || null;
    postageData = settingsMap['page_conseils_pratiques_postage'] || null;
    postageTheme = settingsMap['page_conseils_pratiques_theme_postage'] || null;
    navLinks = settingsMap['page_conseils_pratiques_nav'] || null;
    navTheme = settingsMap['page_conseils_pratiques_theme_nav'] || null;
    chaptersData = settingsMap['page_conseils_pratiques_chapters'] || null;
    chaptersTheme = settingsMap['page_conseils_pratiques_theme_chapters'] || null;
    nextData = settingsMap['page_conseils_pratiques_next'] || null;
    nextTheme = settingsMap['page_conseils_pratiques_theme_next'] || null;
    whyData = settingsMap['page_conseils_pratiques_why'] || null;
    whyTheme = settingsMap['page_conseils_pratiques_theme_why'] || null;
  } catch (err) {
    console.error('Error fetching conseils-pratiques settings in Page:', err);
  }

  return (
    <SitePage pageKey="conseils-pratiques">
      <Content
        heroData={heroData}
        heroTheme={heroTheme}
        postageData={postageData}
        postageTheme={postageTheme}
        navLinks={navLinks}
        navTheme={navTheme}
        chaptersData={chaptersData}
        chaptersTheme={chaptersTheme}
        nextData={nextData}
        nextTheme={nextTheme}
        whyData={whyData}
        whyTheme={whyTheme}
      />
    </SitePage>
  );
}

