import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getHistoire();
}

export async function POST(request) {
  return await AProposAdminController.updateHistoire(request);
}
