import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateTripsHeaderTheme(request);
}
