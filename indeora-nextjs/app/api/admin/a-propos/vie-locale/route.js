import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getVieLocale();
}

export async function POST(request) {
  return await AProposAdminController.updateVieLocale(request);
}
