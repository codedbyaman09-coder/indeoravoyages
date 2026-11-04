import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getSaveursTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateSaveursTheme(request);
}
