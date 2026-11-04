import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getTripsHeader();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateTripsHeader(request);
}
