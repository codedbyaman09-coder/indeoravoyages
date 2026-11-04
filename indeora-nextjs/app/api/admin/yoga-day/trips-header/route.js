import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getTripsHeader();
}

export async function POST(request) {
  return await YogaDayAdminController.updateTripsHeader(request);
}
