import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getGuideIntroTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateGuideIntroTheme(request);
}
