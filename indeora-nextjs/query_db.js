import db from './backend/config/database.js';

async function run() {
    try {
        const [result] = await db.query('UPDATE navbar_links SET url = "/a-propos" WHERE label = "Notre équipe"');
        console.log("Updated rows:", result.affectedRows);
    } catch (e) {
        console.error(e);
    } finally {
        process.exit(0);
    }
}
run();
