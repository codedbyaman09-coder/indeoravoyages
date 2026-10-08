import Content from '../content/pages/index.jsx';
import SitePage from '../components/SitePage.jsx';
import { pageMetadata } from '../content/metadata.js';
import db from '../backend/config/database.js';

export const metadata = pageMetadata('index');
export const dynamic = 'force-dynamic';
export default async function Page() {
    let heroData = null;
    let welcomeData = null;
    let introData = null;
    let collectionData = null;
    let destinationsData = null;
    let inspirationData = null;
    let editorialData = null;
    let feelingData = null;
    let notebookData = null;
    let detailsData = null;
    let founderData = null;
    let processData = null;
    let reviewsData = null;
    let numbersData = null;
    let contactData = null;
    let whyData = null;
    let themeData = null;

    try {
        const [settings] = await db.query('SELECT setting_key, setting_value FROM settings WHERE setting_key IN ("home_theme", "home_hero", "home_welcome", "home_intro", "home_collection", "home_destinations", "home_inspiration", "home_editorial", "home_feeling", "home_notebook", "home_details", "home_founder", "home_process", "home_reviews", "home_numbers", "home_contact", "home_why")');
        settings.forEach(s => {
            if (s.setting_key === 'home_theme') themeData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_hero') heroData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_welcome') welcomeData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_intro') introData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_collection') collectionData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_destinations') destinationsData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_inspiration') inspirationData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_editorial') editorialData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_feeling') feelingData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_notebook') notebookData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_details') detailsData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_founder') founderData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_process') processData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_reviews') reviewsData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_numbers') numbersData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_contact') contactData = JSON.parse(s.setting_value);
            if (s.setting_key === 'home_why') whyData = JSON.parse(s.setting_value);
        });
    } catch (error) {
        console.error('Error fetching home data', error);
    }

    return <SitePage pageKey="index"><Content themeData={themeData} heroData={heroData} welcomeData={welcomeData} introData={introData} collectionData={collectionData} destinationsData={destinationsData} inspirationData={inspirationData} editorialData={editorialData} feelingData={feelingData} notebookData={notebookData} detailsData={detailsData} founderData={founderData} processData={processData} reviewsData={reviewsData} numbersData={numbersData} contactData={contactData} whyData={whyData} /></SitePage>;
}
