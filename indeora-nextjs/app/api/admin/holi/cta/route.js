import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getCta();
}

export async function POST(request) {
  return await HoliAdminController.updateCta(request);
}
