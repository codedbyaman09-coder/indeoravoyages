import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getCtaTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateCtaTheme(request);
}
