import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await HoliAdminController.updateTripsHeaderTheme(request);
}
