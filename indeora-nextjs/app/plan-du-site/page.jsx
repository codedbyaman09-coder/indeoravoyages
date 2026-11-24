import Content from '../../content/pages/plan-du-site.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import PlanDuSiteModel from '../../backend/models/PlanDuSite.js';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const metadata = pageMetadata('plan-du-site');

export default async function Page() {
  let settings = {};
  try {
    settings = await PlanDuSiteModel.getAllPageSettings();
  } catch (err) {
    console.error('Failed to load plan-du-site settings:', err);
  }

  const heroData = settings['page_plan_du_site_hero'] || null;
  const heroTheme = settings['page_plan_du_site_theme_hero'] || null;

  const linksData = settings['page_plan_du_site_links'] || null;
  const linksTheme = settings['page_plan_du_site_theme_links'] || null;

  const whyData = settings['page_plan_du_site_why'] || null;
  const whyTheme = settings['page_plan_du_site_theme_why'] || null;

  return (
    <SitePage pageKey="plan-du-site">
      <Content
        heroData={heroData}
        heroTheme={heroTheme}
        linksData={linksData}
        linksTheme={linksTheme}
        whyData={whyData}
        whyTheme={whyTheme}
      />
    </SitePage>
  );
}
