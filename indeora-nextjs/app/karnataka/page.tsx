import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/karnataka/page";
import KarnatakaTripModel from '../../backend/models/KarnatakaTrip.js';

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
        heroData = await KarnatakaTripModel.getHero();
        heroThemeData = await KarnatakaTripModel.getHeroTheme();
        postageData = await KarnatakaTripModel.getPostage();
        postageThemeData = await KarnatakaTripModel.getPostageTheme();
        factsData = await KarnatakaTripModel.getFacts();
        factsThemeData = await KarnatakaTripModel.getFactsTheme();
        chaptersData = await KarnatakaTripModel.getChapters();
        chaptersThemeData = await KarnatakaTripModel.getChaptersTheme();
        highlightsData = await KarnatakaTripModel.getHighlights();
        highlightsThemeData = await KarnatakaTripModel.getHighlightsTheme();
        filVoyageData = await KarnatakaTripModel.getFilVoyage();
        filVoyageThemeData = await KarnatakaTripModel.getFilVoyageTheme();
        rythmeData = await KarnatakaTripModel.getRythme();
        rythmeThemeData = await KarnatakaTripModel.getRythmeTheme();
        adviceData = await KarnatakaTripModel.getReadingAdvice();
        adviceThemeData = await KarnatakaTripModel.getReadingAdviceTheme();
        programmeData = await KarnatakaTripModel.getProgramme();
        programmeThemeData = await KarnatakaTripModel.getProgrammeTheme();
        organisationData = await KarnatakaTripModel.getOrganisation();
        organisationThemeData = await KarnatakaTripModel.getOrganisationTheme();
        logisticsData = await KarnatakaTripModel.getLogistics();
        logisticsThemeData = await KarnatakaTripModel.getLogisticsTheme();
        faqData = await KarnatakaTripModel.getFaq();
        faqThemeData = await KarnatakaTripModel.getFaqTheme();
        relatedJourneysData = await KarnatakaTripModel.getRelatedJourneys();
        relatedJourneysThemeData = await KarnatakaTripModel.getRelatedJourneysTheme();
        ctaData = await KarnatakaTripModel.getCta();
        ctaThemeData = await KarnatakaTripModel.getCtaTheme();
        whyIndeoraData = await KarnatakaTripModel.getWhyIndeora();
        whyIndeoraThemeData = await KarnatakaTripModel.getWhyIndeoraTheme();
    } catch (e) {
        console.error("Error fetching karnataka data:", e);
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
