import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getGeographie();
}

export async function POST(request) {
  return await AProposAdminController.updateGeographie(request);
}
