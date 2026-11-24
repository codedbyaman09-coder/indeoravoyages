import PlanDuSiteAdminController from '../../../../../backend/controllers/planDuSiteController.js';
export async function GET() { return PlanDuSiteAdminController.getLinksTheme(); }
export async function POST(request) { return PlanDuSiteAdminController.updateLinksTheme(request); }

