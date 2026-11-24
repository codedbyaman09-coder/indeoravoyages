import Content from '../../content/pages/faq.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import FaqModel from '../../backend/models/Faq.js';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const metadata = pageMetadata('faq');

export default async function Page() {
  let settings = {};
  try {
    settings = await FaqModel.getAllPageSettings();
  } catch (err) {
    console.error('Failed to load FAQ settings:', err);
  }

  const heroData = settings['page_faq_hero'] || null;
  const heroTheme = settings['page_faq_theme_hero'] || null;

  const questionsData = settings['page_faq_questions'] || null;
  const questionsTheme = settings['page_faq_theme_questions'] || null;

  const ctaData = settings['page_faq_cta'] || null;
  const ctaTheme = settings['page_faq_theme_cta'] || null;

  const secondFaqData = settings['page_faq_second'] || null;
  const secondFaqTheme = settings['page_faq_theme_second'] || null;

  const whyData = settings['page_faq_why'] || null;
  const whyTheme = settings['page_faq_theme_why'] || null;

  return (
    <SitePage pageKey="faq">
      <Content
        heroData={heroData}
        heroTheme={heroTheme}
        questionsData={questionsData}
        questionsTheme={questionsTheme}
        ctaData={ctaData}
        ctaTheme={ctaTheme}
        secondFaqData={secondFaqData}
        secondFaqTheme={secondFaqTheme}
        whyData={whyData}
        whyTheme={whyTheme}
      />
    </SitePage>
  );
}
