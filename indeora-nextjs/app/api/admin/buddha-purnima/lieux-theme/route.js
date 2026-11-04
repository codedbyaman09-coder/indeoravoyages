import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateLieuxTheme(request);
}
