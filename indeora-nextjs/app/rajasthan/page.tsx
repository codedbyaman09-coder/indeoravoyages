import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/rajasthan/page";
import RajasthanTripModel from '../../backend/models/RajasthanTrip.js';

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
        heroData = await RajasthanTripModel.getHero();
        heroThemeData = await RajasthanTripModel.getHeroTheme();
        postageData = await RajasthanTripModel.getPostage();
        postageThemeData = await RajasthanTripModel.getPostageTheme();
        factsData = await RajasthanTripModel.getFacts();
        factsThemeData = await RajasthanTripModel.getFactsTheme();
        chaptersData = await RajasthanTripModel.getChapters();
        chaptersThemeData = await RajasthanTripModel.getChaptersTheme();
        highlightsData = await RajasthanTripModel.getHighlights();
        highlightsThemeData = await RajasthanTripModel.getHighlightsTheme();
        filVoyageData = await RajasthanTripModel.getFilVoyage();
        filVoyageThemeData = await RajasthanTripModel.getFilVoyageTheme();
        rythmeData = await RajasthanTripModel.getRythme();
        rythmeThemeData = await RajasthanTripModel.getRythmeTheme();
        adviceData = await RajasthanTripModel.getReadingAdvice();
        adviceThemeData = await RajasthanTripModel.getReadingAdviceTheme();
        programmeData = await RajasthanTripModel.getProgramme();
        programmeThemeData = await RajasthanTripModel.getProgrammeTheme();
        organisationData = await RajasthanTripModel.getOrganisation();
        organisationThemeData = await RajasthanTripModel.getOrganisationTheme();
        logisticsData = await RajasthanTripModel.getLogistics();
        logisticsThemeData = await RajasthanTripModel.getLogisticsTheme();
        faqData = await RajasthanTripModel.getFaq();
        faqThemeData = await RajasthanTripModel.getFaqTheme();
        relatedJourneysData = await RajasthanTripModel.getRelatedJourneys();
        relatedJourneysThemeData = await RajasthanTripModel.getRelatedJourneysTheme();
        ctaData = await RajasthanTripModel.getCta();
        ctaThemeData = await RajasthanTripModel.getCtaTheme();
        whyIndeoraData = await RajasthanTripModel.getWhyIndeora();
        whyIndeoraThemeData = await RajasthanTripModel.getWhyIndeoraTheme();
    } catch (e) {
        console.error("Error fetching rajasthan data:", e);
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
