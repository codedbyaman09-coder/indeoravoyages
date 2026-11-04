import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getVoyageTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateVoyageTheme(request);
}
