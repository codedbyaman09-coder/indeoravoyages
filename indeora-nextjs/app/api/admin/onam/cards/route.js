import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getCards();
}

export async function POST(request) {
  return await OnamAdminController.updateCards(request);
}
