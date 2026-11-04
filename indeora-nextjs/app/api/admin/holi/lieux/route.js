import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getLieux();
}

export async function POST(request) {
  return await HoliAdminController.updateLieux(request);
}
