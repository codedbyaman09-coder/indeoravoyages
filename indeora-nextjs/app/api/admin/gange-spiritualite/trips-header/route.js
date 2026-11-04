import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getTripsHeader();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateTripsHeader(request);
}
