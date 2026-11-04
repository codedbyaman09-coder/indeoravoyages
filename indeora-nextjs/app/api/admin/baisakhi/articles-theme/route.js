import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getArticlesTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateArticlesTheme(request);
}
