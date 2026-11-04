import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getPreparer();
}

export async function POST(request) {
  return await AProposAdminController.updatePreparer(request);
}
