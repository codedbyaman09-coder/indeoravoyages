import { BuddhaPurnimaAdminController } from '../../../../../backend/controllers/buddhaPurnimaController.js';

export async function GET() {
  return await BuddhaPurnimaAdminController.getArticles();
}

export async function POST(request) {
  return await BuddhaPurnimaAdminController.updateArticles(request);
}
