import Content from '../../content/pages/inspirations.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import InspirationsModel from '../../backend/models/Inspirations.js';

export const metadata = pageMetadata('inspirations');
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Page() {
  let heroData = null;
  let heroThemeData = null;
  let postageData = null;
  let postageThemeData = null;
  let festivalIntroData = null;
  let festivalIntroThemeData = null;
  let seasonsData = null;
  let seasonsThemeData = null;
  let calendarData = null;
  let calendarThemeData = null;
  let practicalAdviceData = null;
  let practicalAdviceThemeData = null;
  let bonMomentData = null;
  let bonMomentThemeData = null;

  try {
    [
      heroData,
      heroThemeData,
      postageData,
      postageThemeData,
      festivalIntroData,
      festivalIntroThemeData,
      seasonsData,
      seasonsThemeData,
      calendarData,
      calendarThemeData,
      practicalAdviceData,
      practicalAdviceThemeData,
      bonMomentData,
      bonMomentThemeData,
    ] = await Promise.all([
      InspirationsModel.getHero(),
      InspirationsModel.getHeroTheme(),
      InspirationsModel.getPostage(),
      InspirationsModel.getPostageTheme(),
      InspirationsModel.getFestivalIntro(),
      InspirationsModel.getFestivalIntroTheme(),
      InspirationsModel.getSeasons(),
      InspirationsModel.getSeasonsTheme(),
      InspirationsModel.getCalendar(),
      InspirationsModel.getCalendarTheme(),
      InspirationsModel.getPracticalAdvice(),
      InspirationsModel.getPracticalAdviceTheme(),
      InspirationsModel.getBonMoment(),
      InspirationsModel.getBonMomentTheme(),
    ]);
  } catch (e) {
    console.error('Error fetching inspirations data:', e);
  }

  return (
    <SitePage pageKey="inspirations">
      <Content
        heroData={heroData}
        heroThemeData={heroThemeData}
        postageData={postageData}
        postageThemeData={postageThemeData}
        festivalIntroData={festivalIntroData}
        festivalIntroThemeData={festivalIntroThemeData}
        seasonsData={seasonsData}
        seasonsThemeData={seasonsThemeData}
        calendarData={calendarData}
        calendarThemeData={calendarThemeData}
        practicalAdviceData={practicalAdviceData}
        practicalAdviceThemeData={practicalAdviceThemeData}
        bonMomentData={bonMomentData}
        bonMomentThemeData={bonMomentThemeData}
      />
    </SitePage>
  );
}
