import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getArticlesTheme();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateArticlesTheme(request);
}
