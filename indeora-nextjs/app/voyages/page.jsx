import Content from '../../content/pages/voyages.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import VoyagesModel from '../../backend/models/Voyages.js';

export const metadata = pageMetadata('voyages');
export const dynamic = 'force-dynamic';

export default async function Page() {
  let heroData = null;
  let heroThemeData = null;
  let introData = null;
  let introThemeData = null;
  let showcaseData = null;
  let showcaseThemeData = null;
  let regionsData = null;
  let regionsThemeData = null;
  let ctaData = null;
  let whyData = null;

  try {
    heroData = await VoyagesModel.getHero();
    heroThemeData = await VoyagesModel.getHeroTheme();
    introData = await VoyagesModel.getIntro();
    introThemeData = await VoyagesModel.getIntroTheme();
    showcaseData = await VoyagesModel.getShowcase();
    showcaseThemeData = await VoyagesModel.getShowcaseTheme();
    regionsData = await VoyagesModel.getRegions();
    regionsThemeData = await VoyagesModel.getRegionsTheme();
    ctaData = await VoyagesModel.getCta();
    whyData = await VoyagesModel.getWhy();
  } catch (error) {
    console.error('Failed to load Voyages data:', error);
  }

  return (
    <SitePage pageKey="voyages">
      <Content
        heroData={heroData}
        heroThemeData={heroThemeData}
        introData={introData}
        introThemeData={introThemeData}
        showcaseData={showcaseData}
        showcaseThemeData={showcaseThemeData}
        regionsData={regionsData}
        regionsThemeData={regionsThemeData}
        ctaData={ctaData}
        whyData={whyData}
      />
    </SitePage>
  );
}
