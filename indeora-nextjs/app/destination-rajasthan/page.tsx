import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/destination-rajasthan/page";
import SitePage from '../../components/SitePage.jsx';
import db from '../../backend/config/database.js';
import DestinationPlace from '../../backend/models/DestinationPlace.js';

export const metadata = contentMetadata;
export const dynamic = 'force-dynamic';

export default async function Page() {
    let heroData = null;
    let heroTheme = null;
    let stateTheme = null;
    let storyTheme = null;
    let guideData = null;
    let placesData = [];
    let themesData = [];
    let prepData = null;
    let questionData = null;
    let moreData = null;
    let ctaData = null;
    let whyData = null;
    try {
        const [rows] = await db.query('SELECT setting_key, setting_value FROM settings WHERE setting_key IN ("page_rajasthan_hero", "page_rajasthan_theme_hero", "page_rajasthan_guide", "page_rajasthan_theme_state", "page_rajasthan_theme_story")') as [any[], any];
        
        const heroRow = rows.find(r => r.setting_key === "page_rajasthan_hero");
        if (heroRow) heroData = JSON.parse(heroRow.setting_value);

        const heroThemeRow = rows.find(r => r.setting_key === "page_rajasthan_theme_hero");
        if (heroThemeRow) heroTheme = JSON.parse(heroThemeRow.setting_value);
        
        const stateThemeRow = rows.find(r => r.setting_key === "page_rajasthan_theme_state");
        if (stateThemeRow) stateTheme = JSON.parse(stateThemeRow.setting_value);

        const storyThemeRow = rows.find(r => r.setting_key === "page_rajasthan_theme_story");
        if (storyThemeRow) storyTheme = JSON.parse(storyThemeRow.setting_value);
        
        const guideRow = rows.find(r => r.setting_key === "page_rajasthan_guide");
        if (guideRow) guideData = JSON.parse(guideRow.setting_value);

        // Fetch places
        try {
            await DestinationPlace.initializeTable(); // FIX: Initialize before get
            placesData = await DestinationPlace.getByRegion('rajasthan') as any[];
        } catch (e) {
            // Table might not exist yet if not initialized
            console.error("Error fetching places:", e);
        }

        // Fetch themes
        try {
            const DestinationTheme = (await import('../../backend/models/DestinationTheme.js')).default;
            await DestinationTheme.initializeTable(); // FIX: Initialize before get
            themesData = await DestinationTheme.getByRegion('rajasthan') as any[];
        } catch (e) {
            console.error("Error fetching themes:", e);
        }

        // Fetch prepData
        try {
            const DestinationPreparation = (await import('../../backend/models/DestinationPreparation.js')).default;
            await DestinationPreparation.initializeTable(); // FIX: Initialize before get
            prepData = await DestinationPreparation.getByRegion('rajasthan');
        } catch (e) {
            console.error("Error fetching preparations:", e);
        }

        // Fetch questionData
        try {
            const DestinationQuestion = (await import('../../backend/models/DestinationQuestion.js')).default;
            await DestinationQuestion.initializeTable(); // FIX: Initialize before get
            questionData = await DestinationQuestion.getByRegion('rajasthan');
        } catch (e) {
            console.error("Error fetching questions:", e);
        }

        // Fetch moreData
        try {
            const DestinationMore = (await import('../../backend/models/DestinationMore.js')).default;
            await DestinationMore.initializeTable();
            moreData = await DestinationMore.getByRegion('rajasthan');
        } catch (e) {
            console.error("Error fetching more data:", e);
        }

        // Fetch ctaData
        try {
            const DestinationCta = (await import('../../backend/models/DestinationCta.js')).default;
            await DestinationCta.initializeTable();
            ctaData = await DestinationCta.getByRegion('rajasthan');
        } catch (e) {
            console.error("Error fetching CTA data:", e);
        }

        // Fetch whyData
        try {
            const DestinationWhy = (await import('../../backend/models/DestinationWhy.js')).default;
            await DestinationWhy.initializeTable();
            whyData = await DestinationWhy.getByRegion('rajasthan');
        } catch (e) {
            console.error("Error fetching why data:", e);
        }

    } catch (e) {
        console.error("Error fetching rajasthan data:", e);
    }

    return (
        <SitePage pageKey="destination-rajasthan">
            <Content heroData={heroData} heroTheme={heroTheme} stateTheme={stateTheme} storyTheme={storyTheme} guideData={guideData} placesData={placesData} themesData={themesData} prepData={prepData} questionData={questionData} moreData={moreData} ctaData={ctaData} whyData={whyData} />
        </SitePage>
    );
}
