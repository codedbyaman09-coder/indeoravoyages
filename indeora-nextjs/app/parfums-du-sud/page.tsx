import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/parfums-du-sud/page";
import ParfumsDuSudTripModel from '../../backend/models/ParfumsDuSudTrip.js';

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
        heroData = await ParfumsDuSudTripModel.getHero();
        heroThemeData = await ParfumsDuSudTripModel.getHeroTheme();
        postageData = await ParfumsDuSudTripModel.getPostage();
        postageThemeData = await ParfumsDuSudTripModel.getPostageTheme();
        factsData = await ParfumsDuSudTripModel.getFacts();
        factsThemeData = await ParfumsDuSudTripModel.getFactsTheme();
        chaptersData = await ParfumsDuSudTripModel.getChapters();
        chaptersThemeData = await ParfumsDuSudTripModel.getChaptersTheme();
        highlightsData = await ParfumsDuSudTripModel.getHighlights();
        highlightsThemeData = await ParfumsDuSudTripModel.getHighlightsTheme();
        filVoyageData = await ParfumsDuSudTripModel.getFilVoyage();
        filVoyageThemeData = await ParfumsDuSudTripModel.getFilVoyageTheme();
        rythmeData = await ParfumsDuSudTripModel.getRythme();
        rythmeThemeData = await ParfumsDuSudTripModel.getRythmeTheme();
        adviceData = await ParfumsDuSudTripModel.getReadingAdvice();
        adviceThemeData = await ParfumsDuSudTripModel.getReadingAdviceTheme();
        programmeData = await ParfumsDuSudTripModel.getProgramme();
        programmeThemeData = await ParfumsDuSudTripModel.getProgrammeTheme();
        organisationData = await ParfumsDuSudTripModel.getOrganisation();
        organisationThemeData = await ParfumsDuSudTripModel.getOrganisationTheme();
        logisticsData = await ParfumsDuSudTripModel.getLogistics();
        logisticsThemeData = await ParfumsDuSudTripModel.getLogisticsTheme();
        faqData = await ParfumsDuSudTripModel.getFaq();
        faqThemeData = await ParfumsDuSudTripModel.getFaqTheme();
        relatedJourneysData = await ParfumsDuSudTripModel.getRelatedJourneys();
        relatedJourneysThemeData = await ParfumsDuSudTripModel.getRelatedJourneysTheme();
        ctaData = await ParfumsDuSudTripModel.getCta();
        ctaThemeData = await ParfumsDuSudTripModel.getCtaTheme();
        whyIndeoraData = await ParfumsDuSudTripModel.getWhyIndeora();
        whyIndeoraThemeData = await ParfumsDuSudTripModel.getWhyIndeoraTheme();
    } catch (e) {
        console.error("Error fetching parfums-du-sud data:", e);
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
