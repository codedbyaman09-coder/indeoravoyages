import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getWhyTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateWhyTheme(request);
}
