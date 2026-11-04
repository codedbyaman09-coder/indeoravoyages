import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getReperes();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateReperes(request);
}
