import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getHero();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateHero(request);
}
