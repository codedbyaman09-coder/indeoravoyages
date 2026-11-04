import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getRegion();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateRegion(request);
}
