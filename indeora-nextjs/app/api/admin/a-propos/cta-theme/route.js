import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getCtaTheme();
}

export async function POST(request) {
  return await AProposAdminController.updateCtaTheme(request);
}
