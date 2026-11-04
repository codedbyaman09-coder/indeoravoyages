import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updatePreparerTheme(request);
}
