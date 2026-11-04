import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/sources-gange/page";
import SourcesGangeTripModel from '../../backend/models/SourcesGangeTrip.js';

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
        heroData = await SourcesGangeTripModel.getHero();
        heroThemeData = await SourcesGangeTripModel.getHeroTheme();
        postageData = await SourcesGangeTripModel.getPostage();
        postageThemeData = await SourcesGangeTripModel.getPostageTheme();
        factsData = await SourcesGangeTripModel.getFacts();
        factsThemeData = await SourcesGangeTripModel.getFactsTheme();
        chaptersData = await SourcesGangeTripModel.getChapters();
        chaptersThemeData = await SourcesGangeTripModel.getChaptersTheme();
        highlightsData = await SourcesGangeTripModel.getHighlights();
        highlightsThemeData = await SourcesGangeTripModel.getHighlightsTheme();
        filVoyageData = await SourcesGangeTripModel.getFilVoyage();
        filVoyageThemeData = await SourcesGangeTripModel.getFilVoyageTheme();
        rythmeData = await SourcesGangeTripModel.getRythme();
        rythmeThemeData = await SourcesGangeTripModel.getRythmeTheme();
        adviceData = await SourcesGangeTripModel.getReadingAdvice();
        adviceThemeData = await SourcesGangeTripModel.getReadingAdviceTheme();
        programmeData = await SourcesGangeTripModel.getProgramme();
        programmeThemeData = await SourcesGangeTripModel.getProgrammeTheme();
        organisationData = await SourcesGangeTripModel.getOrganisation();
        organisationThemeData = await SourcesGangeTripModel.getOrganisationTheme();
        logisticsData = await SourcesGangeTripModel.getLogistics();
        logisticsThemeData = await SourcesGangeTripModel.getLogisticsTheme();
        faqData = await SourcesGangeTripModel.getFaq();
        faqThemeData = await SourcesGangeTripModel.getFaqTheme();
        relatedJourneysData = await SourcesGangeTripModel.getRelatedJourneys();
        relatedJourneysThemeData = await SourcesGangeTripModel.getRelatedJourneysTheme();
        ctaData = await SourcesGangeTripModel.getCta();
        ctaThemeData = await SourcesGangeTripModel.getCtaTheme();
        whyIndeoraData = await SourcesGangeTripModel.getWhyIndeora();
        whyIndeoraThemeData = await SourcesGangeTripModel.getWhyIndeoraTheme();
    } catch (e) {
        console.error("Error fetching sources-gange data:", e);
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
