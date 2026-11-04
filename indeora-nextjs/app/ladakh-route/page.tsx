import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/ladakh-route/page";
import LadakhRouteTripModel from '../../backend/models/LadakhRouteTrip.js';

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
        heroData = await LadakhRouteTripModel.getHero();
        heroThemeData = await LadakhRouteTripModel.getHeroTheme();
        postageData = await LadakhRouteTripModel.getPostage();
        postageThemeData = await LadakhRouteTripModel.getPostageTheme();
        factsData = await LadakhRouteTripModel.getFacts();
        factsThemeData = await LadakhRouteTripModel.getFactsTheme();
        chaptersData = await LadakhRouteTripModel.getChapters();
        chaptersThemeData = await LadakhRouteTripModel.getChaptersTheme();
        highlightsData = await LadakhRouteTripModel.getHighlights();
        highlightsThemeData = await LadakhRouteTripModel.getHighlightsTheme();
        filVoyageData = await LadakhRouteTripModel.getFilVoyage();
        filVoyageThemeData = await LadakhRouteTripModel.getFilVoyageTheme();
        rythmeData = await LadakhRouteTripModel.getRythme();
        rythmeThemeData = await LadakhRouteTripModel.getRythmeTheme();
        adviceData = await LadakhRouteTripModel.getReadingAdvice();
        adviceThemeData = await LadakhRouteTripModel.getReadingAdviceTheme();
        programmeData = await LadakhRouteTripModel.getProgramme();
        programmeThemeData = await LadakhRouteTripModel.getProgrammeTheme();
        organisationData = await LadakhRouteTripModel.getOrganisation();
        organisationThemeData = await LadakhRouteTripModel.getOrganisationTheme();
        logisticsData = await LadakhRouteTripModel.getLogistics();
        logisticsThemeData = await LadakhRouteTripModel.getLogisticsTheme();
        faqData = await LadakhRouteTripModel.getFaq();
        faqThemeData = await LadakhRouteTripModel.getFaqTheme();
        relatedJourneysData = await LadakhRouteTripModel.getRelatedJourneys();
        relatedJourneysThemeData = await LadakhRouteTripModel.getRelatedJourneysTheme();
        ctaData = await LadakhRouteTripModel.getCta();
        ctaThemeData = await LadakhRouteTripModel.getCtaTheme();
        whyIndeoraData = await LadakhRouteTripModel.getWhyIndeora();
        whyIndeoraThemeData = await LadakhRouteTripModel.getWhyIndeoraTheme();
    } catch (e) {
        console.error("Error fetching ladakh-route data:", e);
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
