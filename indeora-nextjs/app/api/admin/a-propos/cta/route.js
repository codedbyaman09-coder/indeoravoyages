import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getCta();
}

export async function POST(request) {
  return await AProposAdminController.updateCta(request);
}
