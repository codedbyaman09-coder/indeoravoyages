import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getReperesTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateReperesTheme(request);
}
