import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getWhy();
}

export async function POST(request) {
  return await AProposAdminController.updateWhy(request);
}
