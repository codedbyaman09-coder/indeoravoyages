import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/gange-bengale/page";
import GangeBengaleTripModel from '../../backend/models/GangeBengaleTrip.js';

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
        heroData = await GangeBengaleTripModel.getHero();
        heroThemeData = await GangeBengaleTripModel.getHeroTheme();
        postageData = await GangeBengaleTripModel.getPostage();
        postageThemeData = await GangeBengaleTripModel.getPostageTheme();
        factsData = await GangeBengaleTripModel.getFacts();
        factsThemeData = await GangeBengaleTripModel.getFactsTheme();
        chaptersData = await GangeBengaleTripModel.getChapters();
        chaptersThemeData = await GangeBengaleTripModel.getChaptersTheme();
        highlightsData = await GangeBengaleTripModel.getHighlights();
        highlightsThemeData = await GangeBengaleTripModel.getHighlightsTheme();
        filVoyageData = await GangeBengaleTripModel.getFilVoyage();
        filVoyageThemeData = await GangeBengaleTripModel.getFilVoyageTheme();
        rythmeData = await GangeBengaleTripModel.getRythme();
        rythmeThemeData = await GangeBengaleTripModel.getRythmeTheme();
        adviceData = await GangeBengaleTripModel.getReadingAdvice();
        adviceThemeData = await GangeBengaleTripModel.getReadingAdviceTheme();
        programmeData = await GangeBengaleTripModel.getProgramme();
        programmeThemeData = await GangeBengaleTripModel.getProgrammeTheme();
        organisationData = await GangeBengaleTripModel.getOrganisation();
        organisationThemeData = await GangeBengaleTripModel.getOrganisationTheme();
        logisticsData = await GangeBengaleTripModel.getLogistics();
        logisticsThemeData = await GangeBengaleTripModel.getLogisticsTheme();
        faqData = await GangeBengaleTripModel.getFaq();
        faqThemeData = await GangeBengaleTripModel.getFaqTheme();
        relatedJourneysData = await GangeBengaleTripModel.getRelatedJourneys();
        relatedJourneysThemeData = await GangeBengaleTripModel.getRelatedJourneysTheme();
        ctaData = await GangeBengaleTripModel.getCta();
        ctaThemeData = await GangeBengaleTripModel.getCtaTheme();
        whyIndeoraData = await GangeBengaleTripModel.getWhyIndeora();
        whyIndeoraThemeData = await GangeBengaleTripModel.getWhyIndeoraTheme();
    } catch (e) {
        console.error("Error fetching gange-bengale data:", e);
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
