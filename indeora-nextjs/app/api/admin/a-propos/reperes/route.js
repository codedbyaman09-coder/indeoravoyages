import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getReperes();
}

export async function POST(request) {
  return await AProposAdminController.updateReperes(request);
}
