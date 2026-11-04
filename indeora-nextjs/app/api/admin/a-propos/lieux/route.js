import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getLieux();
}

export async function POST(request) {
  return await AProposAdminController.updateLieux(request);
}
