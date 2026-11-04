import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getCards();
}

export async function POST(request) {
  return await AProposAdminController.updateCards(request);
}
