import PlanDuSiteAdminController from '../../../../../backend/controllers/planDuSiteController.js';
export async function GET() { return PlanDuSiteAdminController.getWhyTheme(); }
export async function POST(request) { return PlanDuSiteAdminController.updateWhyTheme(request); }

