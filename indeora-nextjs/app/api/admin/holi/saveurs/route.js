import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getSaveurs();
}

export async function POST(request) {
  return await HoliAdminController.updateSaveurs(request);
}
