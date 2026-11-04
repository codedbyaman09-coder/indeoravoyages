import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getHistoire();
}

export async function POST(request) {
  return await HoliAdminController.updateHistoire(request);
}
