import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/destination-odisha/page";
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
        const heroThemeVal = await Setting.getByKey('page_odisha_theme_hero');
        if (heroThemeVal) {
            heroTheme = typeof heroThemeVal === 'string' ? JSON.parse(heroThemeVal) : heroThemeVal;
        }

        const stateThemeVal = await Setting.getByKey('page_odisha_theme_state');
        if (stateThemeVal) {
            stateTheme = typeof stateThemeVal === 'string' ? JSON.parse(stateThemeVal) : stateThemeVal;
        }

        const navigationThemeVal = await Setting.getByKey('page_odisha_theme_navigation');
        if (navigationThemeVal) {
            navigationTheme = typeof navigationThemeVal === 'string' ? JSON.parse(navigationThemeVal) : navigationThemeVal;
        }

        const storyThemeVal = await Setting.getByKey('page_odisha_theme_story');
        if (storyThemeVal) {
            storyTheme = typeof storyThemeVal === 'string' ? JSON.parse(storyThemeVal) : storyThemeVal;
        }

        const placesThemeVal = await Setting.getByKey('page_odisha_theme_places');
        if (placesThemeVal) {
            placesTheme = typeof placesThemeVal === 'string' ? JSON.parse(placesThemeVal) : placesThemeVal;
        }

        const themesThemeVal = await Setting.getByKey('page_odisha_theme_themes');
        if (themesThemeVal) {
            themesTheme = typeof themesThemeVal === 'string' ? JSON.parse(themesThemeVal) : themesThemeVal;
        }

        const prepThemeVal = await Setting.getByKey('page_odisha_theme_preparation');
        if (prepThemeVal) {
            preparationTheme = typeof prepThemeVal === 'string' ? JSON.parse(prepThemeVal) : prepThemeVal;
        }

        const questionsThemeVal = await Setting.getByKey('page_odisha_theme_questions');
        if (questionsThemeVal) {
            questionsTheme = typeof questionsThemeVal === 'string' ? JSON.parse(questionsThemeVal) : questionsThemeVal;
        }

        const moreThemeVal = await Setting.getByKey('page_odisha_theme_more');
        if (moreThemeVal) {
            moreTheme = typeof moreThemeVal === 'string' ? JSON.parse(moreThemeVal) : moreThemeVal;
        }

        const ctaThemeVal = await Setting.getByKey('page_odisha_theme_cta');
        if (ctaThemeVal) {
            ctaTheme = typeof ctaThemeVal === 'string' ? JSON.parse(ctaThemeVal) : ctaThemeVal;
        }

        const whyThemeVal = await Setting.getByKey('page_odisha_theme_why');
        if (whyThemeVal) {
            whyTheme = typeof whyThemeVal === 'string' ? JSON.parse(whyThemeVal) : whyThemeVal;
        }

        const heroSettingVal = await Setting.getByKey('page_odisha_hero');
        if (heroSettingVal) {
            heroData = typeof heroSettingVal === 'string' ? JSON.parse(heroSettingVal) : heroSettingVal;
        } else {
            heroData = await DestinationGuide.getHeroByRegion('odisha');
        }

        guideData = await DestinationGuide.getByRegion('odisha');

        try {
            await DestinationPlace.initializeTable();
            placesData = await DestinationPlace.getByRegion('odisha');
        } catch (err) {
            console.error("Error fetching places for odisha:", err);
        }

        try {
            await DestinationTheme.initializeTable();
            themesData = await DestinationTheme.getByRegion('odisha');
        } catch (err) {
            console.error("Error fetching themes for odisha:", err);
        }

        try {
            await DestinationPreparation.initializeTable();
            prepData = await DestinationPreparation.getByRegion('odisha');
        } catch (prepErr) {
            console.error("Error fetching preparation for odisha:", prepErr);
        }

        try {
            await DestinationQuestion.initializeTable();
            questionData = await DestinationQuestion.getByRegion('odisha');
        } catch (qErr) {
            console.error("Error fetching questions for odisha:", qErr);
        }

        try {
            await DestinationMore.initializeTable();
            moreData = await DestinationMore.getByRegion('odisha');
        } catch (mErr) {
            console.error("Error fetching more for odisha:", mErr);
        }

        try {
            await DestinationCta.initializeTable();
            ctaData = await DestinationCta.getByRegion('odisha');
        } catch (ctaErr) {
            console.error("Error fetching cta for odisha:", ctaErr);
        }

        try {
            await DestinationWhy.initializeTable();
            whyData = await DestinationWhy.getByRegion('odisha');
        } catch (whyErr) {
            console.error("Error fetching why for odisha:", whyErr);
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
    } catch (e) {
        console.error("Error fetching odisha destination data:", e);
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
