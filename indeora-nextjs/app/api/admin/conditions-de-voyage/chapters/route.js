import ConditionsDeVoyageAdminController from '../../../../../backend/controllers/conditionsDeVoyageController.js';
export async function GET() { return ConditionsDeVoyageAdminController.getChapters(); }
export async function POST(request) { return ConditionsDeVoyageAdminController.updateChapters(request); }

