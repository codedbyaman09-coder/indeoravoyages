import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getNav();
}

export async function POST(request) {
  return await HoliAdminController.updateNav(request);
}
