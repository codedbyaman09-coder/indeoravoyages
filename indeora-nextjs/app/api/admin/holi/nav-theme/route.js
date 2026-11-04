import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getNavTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateNavTheme(request);
}
