import Content from '../../content/pages/creer-mon-voyage.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import CreerMonVoyageModel from '../../backend/models/CreerMonVoyage.js';

export const metadata = pageMetadata('creer-mon-voyage');
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Page() {
  let heroData = null;
  let heroTheme = null;
  let contactsData = null;
  let contactsTheme = null;
  let enquiryData = null;
  let enquiryTheme = null;
  let whyData = null;
  let whyTheme = null;

  try {
    const settingsMap = await CreerMonVoyageModel.getAllPageSettings();

    heroData = settingsMap['page_creer_mon_voyage_hero'] || null;
    heroTheme = settingsMap['page_creer_mon_voyage_theme_hero'] || null;
    contactsData = settingsMap['page_creer_mon_voyage_contacts'] || null;
    contactsTheme = settingsMap['page_creer_mon_voyage_theme_contacts'] || null;
    enquiryData = settingsMap['page_creer_mon_voyage_enquiry'] || null;
    enquiryTheme = settingsMap['page_creer_mon_voyage_theme_enquiry'] || null;
    whyData = settingsMap['page_creer_mon_voyage_why'] || null;
    whyTheme = settingsMap['page_creer_mon_voyage_theme_why'] || null;
  } catch (err) {
    console.error('Error fetching creer-mon-voyage settings in Page:', err);
  }

  return (
    <SitePage pageKey="creer-mon-voyage">
      <Content
        heroData={heroData}
        heroTheme={heroTheme}
        contactsData={contactsData}
        contactsTheme={contactsTheme}
        enquiryData={enquiryData}
        enquiryTheme={enquiryTheme}
        whyData={whyData}
        whyTheme={whyTheme}
      />
    </SitePage>
  );
}
