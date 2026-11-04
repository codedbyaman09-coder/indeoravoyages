import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getVieLocale();
}

export async function POST(request) {
  return await HoliAdminController.updateVieLocale(request);
}
