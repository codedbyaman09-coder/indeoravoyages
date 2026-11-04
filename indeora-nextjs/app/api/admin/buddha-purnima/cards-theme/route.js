import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getCardsTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateCardsTheme(request);
}
