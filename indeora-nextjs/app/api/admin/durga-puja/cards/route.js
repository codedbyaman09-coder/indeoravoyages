import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getCards();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateCards(request);
}
