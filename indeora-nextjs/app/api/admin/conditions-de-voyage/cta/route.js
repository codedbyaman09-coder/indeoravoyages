import ConditionsDeVoyageAdminController from '../../../../../backend/controllers/conditionsDeVoyageController.js';
export async function GET() { return ConditionsDeVoyageAdminController.getCta(); }
export async function POST(request) { return ConditionsDeVoyageAdminController.updateCta(request); }

