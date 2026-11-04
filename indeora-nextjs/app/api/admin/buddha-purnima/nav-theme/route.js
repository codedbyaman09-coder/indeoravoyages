import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getNavTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateNavTheme(request);
}
