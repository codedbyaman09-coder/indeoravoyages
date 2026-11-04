import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getCards();
}

export async function POST(request) {
  return await DiwaliAdminController.updateCards(request);
}
