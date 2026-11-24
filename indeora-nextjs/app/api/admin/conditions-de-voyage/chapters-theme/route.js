import ConditionsDeVoyageAdminController from '../../../../../backend/controllers/conditionsDeVoyageController.js';
export async function GET() { return ConditionsDeVoyageAdminController.getChaptersTheme(); }
export async function POST(request) { return ConditionsDeVoyageAdminController.updateChaptersTheme(request); }

