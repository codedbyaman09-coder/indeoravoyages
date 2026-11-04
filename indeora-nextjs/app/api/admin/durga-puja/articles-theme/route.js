import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getArticlesTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateArticlesTheme(request);
}
