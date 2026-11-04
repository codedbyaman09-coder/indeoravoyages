import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getArticles();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateArticles(request);
}
