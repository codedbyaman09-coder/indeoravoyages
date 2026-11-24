import PlanDuSiteAdminController from '../../../../../backend/controllers/planDuSiteController.js';
export async function GET() { return PlanDuSiteAdminController.getLinks(); }
export async function POST(request) { return PlanDuSiteAdminController.updateLinks(request); }

