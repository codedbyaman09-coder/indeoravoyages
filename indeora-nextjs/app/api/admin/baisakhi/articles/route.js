import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getArticles();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateArticles(request);
}
