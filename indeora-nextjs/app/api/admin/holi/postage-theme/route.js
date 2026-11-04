import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getPostageTheme();
}

export async function POST(request) {
  return await HoliAdminController.updatePostageTheme(request);
}
