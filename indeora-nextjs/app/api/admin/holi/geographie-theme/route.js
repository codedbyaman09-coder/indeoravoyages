import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateGeographieTheme(request);
}
