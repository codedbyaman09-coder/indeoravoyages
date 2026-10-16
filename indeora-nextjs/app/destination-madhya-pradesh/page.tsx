import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/destination-madhya-pradesh/page";
import DestinationGuide from "../../backend/models/DestinationGuide.js";
import DestinationPlace from "../../backend/models/DestinationPlace.js";
import DestinationTheme from "../../backend/models/DestinationTheme.js";
import DestinationPreparation from "../../backend/models/DestinationPreparation.js";
import DestinationQuestion from "../../backend/models/DestinationQuestion.js";
import DestinationMore from "../../backend/models/DestinationMore.js";
import DestinationCta from "../../backend/models/DestinationCta.js";
import DestinationWhy from "../../backend/models/DestinationWhy.js";
import Setting from "../../backend/models/Setting.js";

export const metadata = contentMetadata;
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Page() {
    let heroData = null;
    let heroTheme = null;
    let guideData = null;
    let stateTheme = null;
    let navigationTheme = null;
    let storyTheme = null;
    let placesTheme = null;
    let placesData: any[] = [];
    let themesTheme = null;
    let themesData: any[] = [];
    let preparationTheme = null;
    let prepData = null;
    let questionsTheme = null;
    let questionData = null;
    let moreTheme = null;
    let moreData = null;
    let ctaTheme = null;
    let ctaData = null;
    let whyTheme = null;
    let whyData = null;

    try {
        const heroThemeVal = await Setting.getByKey('page_madhya-pradesh_theme_hero');
        if (heroThemeVal) {
            heroTheme = typeof heroThemeVal === 'string' ? JSON.parse(heroThemeVal) : heroThemeVal;
        }

        const stateThemeVal = await Setting.getByKey('page_madhya-pradesh_theme_state');
        if (stateThemeVal) {
            stateTheme = typeof stateThemeVal === 'string' ? JSON.parse(stateThemeVal) : stateThemeVal;
        }

        const navigationThemeVal = await Setting.getByKey('page_madhya-pradesh_theme_navigation');
        if (navigationThemeVal) {
            navigationTheme = typeof navigationThemeVal === 'string' ? JSON.parse(navigationThemeVal) : navigationThemeVal;
        }

        const storyThemeVal = await Setting.getByKey('page_madhya-pradesh_theme_story');
        if (storyThemeVal) {
            storyTheme = typeof storyThemeVal === 'string' ? JSON.parse(storyThemeVal) : storyThemeVal;
        }

        const placesThemeVal = await Setting.getByKey('page_madhya-pradesh_theme_places');
        if (placesThemeVal) {
            placesTheme = typeof placesThemeVal === 'string' ? JSON.parse(placesThemeVal) : placesThemeVal;
        }

        const themesThemeVal = await Setting.getByKey('page_madhya-pradesh_theme_themes');
        if (themesThemeVal) {
            themesTheme = typeof themesThemeVal === 'string' ? JSON.parse(themesThemeVal) : themesThemeVal;
        }

        const prepThemeVal = await Setting.getByKey('page_madhya-pradesh_theme_preparation');
        if (prepThemeVal) {
            preparationTheme = typeof prepThemeVal === 'string' ? JSON.parse(prepThemeVal) : prepThemeVal;
        }

        const questionsThemeVal = await Setting.getByKey('page_madhya-pradesh_theme_questions');
        if (questionsThemeVal) {
            questionsTheme = typeof questionsThemeVal === 'string' ? JSON.parse(questionsThemeVal) : questionsThemeVal;
        }

        const moreThemeVal = await Setting.getByKey('page_madhya-pradesh_theme_more');
        if (moreThemeVal) {
            moreTheme = typeof moreThemeVal === 'string' ? JSON.parse(moreThemeVal) : moreThemeVal;
        }

        const ctaThemeVal = await Setting.getByKey('page_madhya-pradesh_theme_cta');
        if (ctaThemeVal) {
            ctaTheme = typeof ctaThemeVal === 'string' ? JSON.parse(ctaThemeVal) : ctaThemeVal;
        }

        const whyThemeVal = await Setting.getByKey('page_madhya-pradesh_theme_why');
        if (whyThemeVal) {
            whyTheme = typeof whyThemeVal === 'string' ? JSON.parse(whyThemeVal) : whyThemeVal;
        }

        // Fetch Hero & Guide
        heroData = await DestinationGuide.getHeroByRegion('madhya-pradesh');
        guideData = await DestinationGuide.getByRegion('madhya-pradesh');

        // Fetch Places
        const placesDb = await DestinationPlace.getByRegion('madhya-pradesh');
        if (placesDb && placesDb.length > 0) {
            placesData = placesDb;
        }

        // Fetch Themes
        const themesDb = await DestinationTheme.getByRegion('madhya-pradesh');
        if (themesDb && themesDb.length > 0) {
            themesData = themesDb;
        }

        // Fetch Preparation
        const prepDb = await DestinationPreparation.getByRegion('madhya-pradesh');
        if (prepDb) {
            prepData = prepDb;
        }

        // Fetch Questions
        const qDb = await DestinationQuestion.getByRegion('madhya-pradesh');
        if (qDb) {
            questionData = qDb;
        }

        // Fetch More
        const moreDb = await DestinationMore.getByRegion('madhya-pradesh');
        if (moreDb) {
            moreData = moreDb;
        }

        // Fetch CTA
        const ctaDb = await DestinationCta.getByRegion('madhya-pradesh');
        if (ctaDb) {
            ctaData = ctaDb;
        }

        // Fetch Why
        const whyDb = await DestinationWhy.getByRegion('madhya-pradesh');
        if (whyDb) {
            whyData = whyDb;
        }
    } catch (e) {
        console.error('Failed to load dynamic data for Madhya Pradesh:', e);
    }

    return (
        <Content
            heroData={heroData}
            heroTheme={heroTheme}
            guideData={guideData}
            stateTheme={stateTheme}
            navigationTheme={navigationTheme}
            storyTheme={storyTheme}
            placesTheme={placesTheme}
            placesData={placesData}
            themesTheme={themesTheme}
            themesData={themesData}
            preparationTheme={preparationTheme}
            prepData={prepData}
            questionsTheme={questionsTheme}
            questionData={questionData}
            moreTheme={moreTheme}
            moreData={moreData}
            ctaTheme={ctaTheme}
            ctaData={ctaData}
            whyTheme={whyTheme}
            whyData={whyData}
        />
    );
}
