import PlanDuSiteAdminController from '../../../../../backend/controllers/planDuSiteController.js';
export async function GET() { return PlanDuSiteAdminController.getWhy(); }
export async function POST(request) { return PlanDuSiteAdminController.updateWhy(request); }

