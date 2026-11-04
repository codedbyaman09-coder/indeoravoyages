import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getPreparer();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updatePreparer(request);
}
