import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/rajasthan-rural/page";
import RajasthanRuralTripModel from '../../backend/models/RajasthanRuralTrip.js';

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
        heroData = await RajasthanRuralTripModel.getHero();
        heroThemeData = await RajasthanRuralTripModel.getHeroTheme();
        postageData = await RajasthanRuralTripModel.getPostage();
        postageThemeData = await RajasthanRuralTripModel.getPostageTheme();
        factsData = await RajasthanRuralTripModel.getFacts();
        factsThemeData = await RajasthanRuralTripModel.getFactsTheme();
        chaptersData = await RajasthanRuralTripModel.getChapters();
        chaptersThemeData = await RajasthanRuralTripModel.getChaptersTheme();
        highlightsData = await RajasthanRuralTripModel.getHighlights();
        highlightsThemeData = await RajasthanRuralTripModel.getHighlightsTheme();
        filVoyageData = await RajasthanRuralTripModel.getFilVoyage();
        filVoyageThemeData = await RajasthanRuralTripModel.getFilVoyageTheme();
        rythmeData = await RajasthanRuralTripModel.getRythme();
        rythmeThemeData = await RajasthanRuralTripModel.getRythmeTheme();
        adviceData = await RajasthanRuralTripModel.getReadingAdvice();
        adviceThemeData = await RajasthanRuralTripModel.getReadingAdviceTheme();
        programmeData = await RajasthanRuralTripModel.getProgramme();
        programmeThemeData = await RajasthanRuralTripModel.getProgrammeTheme();
        organisationData = await RajasthanRuralTripModel.getOrganisation();
        organisationThemeData = await RajasthanRuralTripModel.getOrganisationTheme();
        logisticsData = await RajasthanRuralTripModel.getLogistics();
        logisticsThemeData = await RajasthanRuralTripModel.getLogisticsTheme();
        faqData = await RajasthanRuralTripModel.getFaq();
        faqThemeData = await RajasthanRuralTripModel.getFaqTheme();
        relatedJourneysData = await RajasthanRuralTripModel.getRelatedJourneys();
        relatedJourneysThemeData = await RajasthanRuralTripModel.getRelatedJourneysTheme();
        ctaData = await RajasthanRuralTripModel.getCta();
        ctaThemeData = await RajasthanRuralTripModel.getCtaTheme();
        whyIndeoraData = await RajasthanRuralTripModel.getWhyIndeora();
        whyIndeoraThemeData = await RajasthanRuralTripModel.getWhyIndeoraTheme();
    } catch (e) {
        console.error("Error fetching rajasthan-rural data:", e);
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
