import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateTripsHeaderTheme(request);
}
