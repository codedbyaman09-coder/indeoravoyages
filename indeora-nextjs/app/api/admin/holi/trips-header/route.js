import { HoliAdminController } from '../../../../../backend/controllers/holiController.js';

export async function GET() {
  return await HoliAdminController.getTripsHeader();
}

export async function POST(request) {
  return await HoliAdminController.updateTripsHeader(request);
}
