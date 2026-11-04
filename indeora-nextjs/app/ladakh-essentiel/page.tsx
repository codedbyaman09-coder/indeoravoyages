import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/ladakh-essentiel/page";
import LadakhEssentielTripModel from '../../backend/models/LadakhEssentielTrip.js';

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
        heroData = await LadakhEssentielTripModel.getHero();
        heroThemeData = await LadakhEssentielTripModel.getHeroTheme();
        postageData = await LadakhEssentielTripModel.getPostage();
        postageThemeData = await LadakhEssentielTripModel.getPostageTheme();
        factsData = await LadakhEssentielTripModel.getFacts();
        factsThemeData = await LadakhEssentielTripModel.getFactsTheme();
        chaptersData = await LadakhEssentielTripModel.getChapters();
        chaptersThemeData = await LadakhEssentielTripModel.getChaptersTheme();
        highlightsData = await LadakhEssentielTripModel.getHighlights();
        highlightsThemeData = await LadakhEssentielTripModel.getHighlightsTheme();
        filVoyageData = await LadakhEssentielTripModel.getFilVoyage();
        filVoyageThemeData = await LadakhEssentielTripModel.getFilVoyageTheme();
        rythmeData = await LadakhEssentielTripModel.getRythme();
        rythmeThemeData = await LadakhEssentielTripModel.getRythmeTheme();
        adviceData = await LadakhEssentielTripModel.getReadingAdvice();
        adviceThemeData = await LadakhEssentielTripModel.getReadingAdviceTheme();
        programmeData = await LadakhEssentielTripModel.getProgramme();
        programmeThemeData = await LadakhEssentielTripModel.getProgrammeTheme();
        organisationData = await LadakhEssentielTripModel.getOrganisation();
        organisationThemeData = await LadakhEssentielTripModel.getOrganisationTheme();
        logisticsData = await LadakhEssentielTripModel.getLogistics();
        logisticsThemeData = await LadakhEssentielTripModel.getLogisticsTheme();
        faqData = await LadakhEssentielTripModel.getFaq();
        faqThemeData = await LadakhEssentielTripModel.getFaqTheme();
        relatedJourneysData = await LadakhEssentielTripModel.getRelatedJourneys();
        relatedJourneysThemeData = await LadakhEssentielTripModel.getRelatedJourneysTheme();
        ctaData = await LadakhEssentielTripModel.getCta();
        ctaThemeData = await LadakhEssentielTripModel.getCtaTheme();
        whyIndeoraData = await LadakhEssentielTripModel.getWhyIndeora();
        whyIndeoraThemeData = await LadakhEssentielTripModel.getWhyIndeoraTheme();
    } catch (e) {
        console.error("Error fetching ladakh-essentiel data:", e);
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
