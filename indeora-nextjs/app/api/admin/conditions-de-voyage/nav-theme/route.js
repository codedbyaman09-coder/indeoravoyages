import ConditionsDeVoyageAdminController from '../../../../../backend/controllers/conditionsDeVoyageController.js';
export async function GET() { return ConditionsDeVoyageAdminController.getNavTheme(); }
export async function POST(request) { return ConditionsDeVoyageAdminController.updateNavTheme(request); }

