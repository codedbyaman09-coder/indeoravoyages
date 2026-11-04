import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getRegard();
}

export async function POST(request) {
  return await HoliAdminController.updateRegard(request);
}
