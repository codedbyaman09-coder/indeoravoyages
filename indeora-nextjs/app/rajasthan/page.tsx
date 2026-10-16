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
    let whyIndeoraData = null;
    try {
        heroData = await RajasthanTripModel.getHero();
        postageData = await RajasthanTripModel.getPostage();
        factsData = await RajasthanTripModel.getFacts();
        chaptersData = await RajasthanTripModel.getChapters();
        highlightsData = await RajasthanTripModel.getHighlights();
        filVoyageData = await RajasthanTripModel.getFilVoyage();
        rythmeData = await RajasthanTripModel.getRythme();
        adviceData = await RajasthanTripModel.getReadingAdvice();
        programmeData = await RajasthanTripModel.getProgramme();
        organisationData = await RajasthanTripModel.getOrganisation();
        logisticsData = await RajasthanTripModel.getLogistics();
        faqData = await RajasthanTripModel.getFaq();
        relatedJourneysData = await RajasthanTripModel.getRelatedJourneys();
        ctaData = await RajasthanTripModel.getCta();
        whyIndeoraData = await RajasthanTripModel.getWhyIndeora();
    } catch (e) {
        console.error("Error fetching rajasthan data:", e);
    }

    return (
        <Content
            heroData={heroData}
            postageData={postageData}
            factsData={factsData}
            chaptersData={chaptersData}
            highlightsData={highlightsData}
            filVoyageData={filVoyageData}
            rythmeData={rythmeData}
            adviceData={adviceData}
            programmeData={programmeData}
            organisationData={organisationData}
            logisticsData={logisticsData}
            faqData={faqData}
            relatedJourneysData={relatedJourneysData}
            ctaData={ctaData}
            whyIndeoraData={whyIndeoraData}
        />
    );
}
