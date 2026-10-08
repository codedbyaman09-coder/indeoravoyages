import db from './backend/config/database.js';

async function run() {
    try {
        const [rows] = await db.query('SELECT setting_value FROM settings WHERE setting_key = "destinations_banner"');
        let bannerData = JSON.parse(rows[0].setting_value);
        
        // Remove the image so the default stamp shows
        bannerData.image = '';
        
        await db.query('UPDATE settings SET setting_value = ? WHERE setting_key = "destinations_banner"', [JSON.stringify(bannerData)]);
        
        console.log("Banner updated successfully in database.");
    } catch (e) {
        console.error(e);
    } finally {
        process.exit(0);
    }
}
run();
