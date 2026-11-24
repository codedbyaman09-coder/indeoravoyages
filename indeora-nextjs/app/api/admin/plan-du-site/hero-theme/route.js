import PlanDuSiteAdminController from '../../../../../backend/controllers/planDuSiteController.js';
export async function GET() { return PlanDuSiteAdminController.getHeroTheme(); }
export async function POST(request) { return PlanDuSiteAdminController.updateHeroTheme(request); }

