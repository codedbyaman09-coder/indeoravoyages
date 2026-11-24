import ConditionsDeVoyageAdminController from '../../../../../backend/controllers/conditionsDeVoyageController.js';
export async function GET() { return ConditionsDeVoyageAdminController.getNav(); }
export async function POST(request) { return ConditionsDeVoyageAdminController.updateNav(request); }

