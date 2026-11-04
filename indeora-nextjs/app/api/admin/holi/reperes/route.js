import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getReperes();
}

export async function POST(request) {
  return await HoliAdminController.updateReperes(request);
}
