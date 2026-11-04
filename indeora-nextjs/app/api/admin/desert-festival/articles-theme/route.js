import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getArticlesTheme();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateArticlesTheme(request);
}
