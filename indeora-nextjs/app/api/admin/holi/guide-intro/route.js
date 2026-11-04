import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getGuideIntro();
}

export async function POST(request) {
  return await HoliAdminController.updateGuideIntro(request);
}
