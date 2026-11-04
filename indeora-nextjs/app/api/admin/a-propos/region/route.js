import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getRegion();
}

export async function POST(request) {
  return await AProposAdminController.updateRegion(request);
}
