import PlanDuSiteAdminController from '../../../../../backend/controllers/planDuSiteController.js';
export async function GET() { return PlanDuSiteAdminController.getHero(); }
export async function POST(request) { return PlanDuSiteAdminController.updateHero(request); }

