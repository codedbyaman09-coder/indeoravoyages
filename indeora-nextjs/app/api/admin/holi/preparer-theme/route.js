import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await HoliAdminController.updatePreparerTheme(request);
}
