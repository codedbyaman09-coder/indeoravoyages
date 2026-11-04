import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/triangle-or-tigres/page";
import TriangleOrTigresTripModel from '../../backend/models/TriangleOrTigresTrip.js';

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
        heroData = await TriangleOrTigresTripModel.getHero();
        heroThemeData = await TriangleOrTigresTripModel.getHeroTheme();
        postageData = await TriangleOrTigresTripModel.getPostage();
        postageThemeData = await TriangleOrTigresTripModel.getPostageTheme();
        factsData = await TriangleOrTigresTripModel.getFacts();
        factsThemeData = await TriangleOrTigresTripModel.getFactsTheme();
        chaptersData = await TriangleOrTigresTripModel.getChapters();
        chaptersThemeData = await TriangleOrTigresTripModel.getChaptersTheme();
        highlightsData = await TriangleOrTigresTripModel.getHighlights();
        highlightsThemeData = await TriangleOrTigresTripModel.getHighlightsTheme();
        filVoyageData = await TriangleOrTigresTripModel.getFilVoyage();
        filVoyageThemeData = await TriangleOrTigresTripModel.getFilVoyageTheme();
        rythmeData = await TriangleOrTigresTripModel.getRythme();
        rythmeThemeData = await TriangleOrTigresTripModel.getRythmeTheme();
        adviceData = await TriangleOrTigresTripModel.getReadingAdvice();
        adviceThemeData = await TriangleOrTigresTripModel.getReadingAdviceTheme();
        programmeData = await TriangleOrTigresTripModel.getProgramme();
        programmeThemeData = await TriangleOrTigresTripModel.getProgrammeTheme();
        organisationData = await TriangleOrTigresTripModel.getOrganisation();
        organisationThemeData = await TriangleOrTigresTripModel.getOrganisationTheme();
        logisticsData = await TriangleOrTigresTripModel.getLogistics();
        logisticsThemeData = await TriangleOrTigresTripModel.getLogisticsTheme();
        faqData = await TriangleOrTigresTripModel.getFaq();
        faqThemeData = await TriangleOrTigresTripModel.getFaqTheme();
        relatedJourneysData = await TriangleOrTigresTripModel.getRelatedJourneys();
        relatedJourneysThemeData = await TriangleOrTigresTripModel.getRelatedJourneysTheme();
        ctaData = await TriangleOrTigresTripModel.getCta();
        ctaThemeData = await TriangleOrTigresTripModel.getCtaTheme();
        whyIndeoraData = await TriangleOrTigresTripModel.getWhyIndeora();
        whyIndeoraThemeData = await TriangleOrTigresTripModel.getWhyIndeoraTheme();
    } catch (e) {
        console.error("Error fetching Triangle Or Tigres trip data:", e);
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
