import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getRegion();
}

export async function POST(request) {
  return await HoliAdminController.updateRegion(request);
}
