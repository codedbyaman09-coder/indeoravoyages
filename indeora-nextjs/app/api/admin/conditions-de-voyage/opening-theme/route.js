import ConditionsDeVoyageAdminController from '../../../../../backend/controllers/conditionsDeVoyageController.js';
export async function GET() { return ConditionsDeVoyageAdminController.getOpeningTheme(); }
export async function POST(request) { return ConditionsDeVoyageAdminController.updateOpeningTheme(request); }

