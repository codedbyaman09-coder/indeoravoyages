import ConditionsDeVoyageAdminController from '../../../../../backend/controllers/conditionsDeVoyageController.js';
export async function GET() { return ConditionsDeVoyageAdminController.getOpening(); }
export async function POST(request) { return ConditionsDeVoyageAdminController.updateOpening(request); }

