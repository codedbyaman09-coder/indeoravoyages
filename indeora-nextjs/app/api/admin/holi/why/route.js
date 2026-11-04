import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getWhy();
}

export async function POST(request) {
  return await HoliAdminController.updateWhy(request);
}
