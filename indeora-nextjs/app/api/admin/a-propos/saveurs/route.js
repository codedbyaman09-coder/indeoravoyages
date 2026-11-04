import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getSaveurs();
}

export async function POST(request) {
  return await AProposAdminController.updateSaveurs(request);
}
