import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getRegionTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateRegionTheme(request);
}
