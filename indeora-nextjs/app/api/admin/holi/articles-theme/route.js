import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getArticlesTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateArticlesTheme(request);
}
