import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getCards();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateCards(request);
}
