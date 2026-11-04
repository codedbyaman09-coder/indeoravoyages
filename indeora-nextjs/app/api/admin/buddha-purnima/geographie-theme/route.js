import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateGeographieTheme(request);
}
