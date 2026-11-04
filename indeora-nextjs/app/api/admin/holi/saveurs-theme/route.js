import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getSaveursTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateSaveursTheme(request);
}
