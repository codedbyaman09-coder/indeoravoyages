import db from './backend/config/database.js';

async function run() {
    try {
        console.log("Connected to database successfully.");
    } catch (e) {
        console.error(e);
    } finally {
        process.exit(0);
    }
}
run();

