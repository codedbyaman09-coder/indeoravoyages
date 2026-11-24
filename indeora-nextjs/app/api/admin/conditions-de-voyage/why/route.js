import ConditionsDeVoyageAdminController from '../../../../../backend/controllers/conditionsDeVoyageController.js';
export async function GET() { return ConditionsDeVoyageAdminController.getWhy(); }
export async function POST(request) { return ConditionsDeVoyageAdminController.updateWhy(request); }

