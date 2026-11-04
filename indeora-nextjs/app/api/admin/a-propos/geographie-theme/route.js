import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await AProposAdminController.updateGeographieTheme(request);
}
