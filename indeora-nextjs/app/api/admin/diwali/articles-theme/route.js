import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getArticlesTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateArticlesTheme(request);
}
