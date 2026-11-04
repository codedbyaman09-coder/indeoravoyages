import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getArticlesTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateArticlesTheme(request);
}
