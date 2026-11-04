import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/sur-les-pas-bouddha/page";
import SurLesPasBouddhaTripModel from '../../backend/models/SurLesPasBouddhaTrip.js';

export const metadata = contentMetadata;
export const dynamic = 'force-dynamic';

export default async function Page() {
    let heroData = null;
    let postageData = null;
    let factsData = null;
    let chaptersData = null;
    let highlightsData = null;
    let filVoyageData = null;
    let rythmeData = null;
    let adviceData = null;
    let programmeData = null;
    let organisationData = null;
    let logisticsData = null;
    let faqData = null;
    let relatedJourneysData = null;
    let ctaData = null;
    let ctaThemeData = null;
    let whyIndeoraData = null;
    let whyIndeoraThemeData = null;
    let heroThemeData = null;
    let postageThemeData = null;
    let factsThemeData = null;
    let chaptersThemeData = null;
    let highlightsThemeData = null;
    let filVoyageThemeData = null;
    let rythmeThemeData = null;
    let adviceThemeData = null;
    let programmeThemeData = null;
    let organisationThemeData = null;
    let logisticsThemeData = null;
    let faqThemeData = null;
    let relatedJourneysThemeData = null;

    try {
        heroData = await SurLesPasBouddhaTripModel.getHero();
        heroThemeData = await SurLesPasBouddhaTripModel.getHeroTheme();
        postageData = await SurLesPasBouddhaTripModel.getPostage();
        postageThemeData = await SurLesPasBouddhaTripModel.getPostageTheme();
        factsData = await SurLesPasBouddhaTripModel.getFacts();
        factsThemeData = await SurLesPasBouddhaTripModel.getFactsTheme();
        chaptersData = await SurLesPasBouddhaTripModel.getChapters();
        chaptersThemeData = await SurLesPasBouddhaTripModel.getChaptersTheme();
        highlightsData = await SurLesPasBouddhaTripModel.getHighlights();
        highlightsThemeData = await SurLesPasBouddhaTripModel.getHighlightsTheme();
        filVoyageData = await SurLesPasBouddhaTripModel.getFilVoyage();
        filVoyageThemeData = await SurLesPasBouddhaTripModel.getFilVoyageTheme();
        rythmeData = await SurLesPasBouddhaTripModel.getRythme();
        rythmeThemeData = await SurLesPasBouddhaTripModel.getRythmeTheme();
        adviceData = await SurLesPasBouddhaTripModel.getReadingAdvice();
        adviceThemeData = await SurLesPasBouddhaTripModel.getReadingAdviceTheme();
        programmeData = await SurLesPasBouddhaTripModel.getProgramme();
        programmeThemeData = await SurLesPasBouddhaTripModel.getProgrammeTheme();
        organisationData = await SurLesPasBouddhaTripModel.getOrganisation();
        organisationThemeData = await SurLesPasBouddhaTripModel.getOrganisationTheme();
        logisticsData = await SurLesPasBouddhaTripModel.getLogistics();
        logisticsThemeData = await SurLesPasBouddhaTripModel.getLogisticsTheme();
        faqData = await SurLesPasBouddhaTripModel.getFaq();
        faqThemeData = await SurLesPasBouddhaTripModel.getFaqTheme();
        relatedJourneysData = await SurLesPasBouddhaTripModel.getRelatedJourneys();
        relatedJourneysThemeData = await SurLesPasBouddhaTripModel.getRelatedJourneysTheme();
        ctaData = await SurLesPasBouddhaTripModel.getCta();
        ctaThemeData = await SurLesPasBouddhaTripModel.getCtaTheme();
        whyIndeoraData = await SurLesPasBouddhaTripModel.getWhyIndeora();
        whyIndeoraThemeData = await SurLesPasBouddhaTripModel.getWhyIndeoraTheme();
    } catch (e) {
        console.error("Error fetching sur-les-pas-bouddha data:", e);
    }

    return (
        <Content
            heroData={heroData}
            heroThemeData={heroThemeData}
            postageData={postageData}
            postageThemeData={postageThemeData}
            factsData={factsData}
            factsThemeData={factsThemeData}
            chaptersData={chaptersData}
            chaptersThemeData={chaptersThemeData}
            highlightsData={highlightsData}
            highlightsThemeData={highlightsThemeData}
            filVoyageData={filVoyageData}
            filVoyageThemeData={filVoyageThemeData}
            rythmeData={rythmeData}
            rythmeThemeData={rythmeThemeData}
            adviceData={adviceData}
            adviceThemeData={adviceThemeData}
            programmeData={programmeData}
            programmeThemeData={programmeThemeData}
            organisationData={organisationData}
            organisationThemeData={organisationThemeData}
            logisticsData={logisticsData}
            logisticsThemeData={logisticsThemeData}
            faqData={faqData}
            faqThemeData={faqThemeData}
            relatedJourneysData={relatedJourneysData}
            relatedJourneysThemeData={relatedJourneysThemeData}
            ctaData={ctaData}
            ctaThemeData={ctaThemeData}
            whyIndeoraData={whyIndeoraData}
            whyIndeoraThemeData={whyIndeoraThemeData}
        />
    );
}
