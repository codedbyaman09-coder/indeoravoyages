import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getPostage();
}

export async function POST(request) {
  return await HoliAdminController.updatePostage(request);
}
