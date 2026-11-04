import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getRegionTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateRegionTheme(request);
}
