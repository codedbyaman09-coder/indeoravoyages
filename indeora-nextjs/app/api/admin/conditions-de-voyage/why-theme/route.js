import ConditionsDeVoyageAdminController from '../../../../../backend/controllers/conditionsDeVoyageController.js';
export async function GET() { return ConditionsDeVoyageAdminController.getWhyTheme(); }
export async function POST(request) { return ConditionsDeVoyageAdminController.updateWhyTheme(request); }

