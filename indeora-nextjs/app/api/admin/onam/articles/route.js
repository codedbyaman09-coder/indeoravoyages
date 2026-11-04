import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getArticles();
}

export async function POST(request) {
  return await OnamAdminController.updateArticles(request);
}
