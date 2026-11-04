import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateVieLocaleTheme(request);
}
