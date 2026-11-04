import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/kerala-bien-etre/page";
import KeralaBienEtreTripModel from '../../backend/models/KeralaBienEtreTrip.js';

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
        heroData = await KeralaBienEtreTripModel.getHero();
        heroThemeData = await KeralaBienEtreTripModel.getHeroTheme();
        postageData = await KeralaBienEtreTripModel.getPostage();
        postageThemeData = await KeralaBienEtreTripModel.getPostageTheme();
        factsData = await KeralaBienEtreTripModel.getFacts();
        factsThemeData = await KeralaBienEtreTripModel.getFactsTheme();
        chaptersData = await KeralaBienEtreTripModel.getChapters();
        chaptersThemeData = await KeralaBienEtreTripModel.getChaptersTheme();
        highlightsData = await KeralaBienEtreTripModel.getHighlights();
        highlightsThemeData = await KeralaBienEtreTripModel.getHighlightsTheme();
        filVoyageData = await KeralaBienEtreTripModel.getFilVoyage();
        filVoyageThemeData = await KeralaBienEtreTripModel.getFilVoyageTheme();
        rythmeData = await KeralaBienEtreTripModel.getRythme();
        rythmeThemeData = await KeralaBienEtreTripModel.getRythmeTheme();
        adviceData = await KeralaBienEtreTripModel.getReadingAdvice();
        adviceThemeData = await KeralaBienEtreTripModel.getReadingAdviceTheme();
        programmeData = await KeralaBienEtreTripModel.getProgramme();
        programmeThemeData = await KeralaBienEtreTripModel.getProgrammeTheme();
        organisationData = await KeralaBienEtreTripModel.getOrganisation();
        organisationThemeData = await KeralaBienEtreTripModel.getOrganisationTheme();
        logisticsData = await KeralaBienEtreTripModel.getLogistics();
        logisticsThemeData = await KeralaBienEtreTripModel.getLogisticsTheme();
        faqData = await KeralaBienEtreTripModel.getFaq();
        faqThemeData = await KeralaBienEtreTripModel.getFaqTheme();
        relatedJourneysData = await KeralaBienEtreTripModel.getRelatedJourneys();
        relatedJourneysThemeData = await KeralaBienEtreTripModel.getRelatedJourneysTheme();
        ctaData = await KeralaBienEtreTripModel.getCta();
        ctaThemeData = await KeralaBienEtreTripModel.getCtaTheme();
        whyIndeoraData = await KeralaBienEtreTripModel.getWhyIndeora();
        whyIndeoraThemeData = await KeralaBienEtreTripModel.getWhyIndeoraTheme();
    } catch (e) {
        console.error("Error fetching kerala-bien-etre data:", e);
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
