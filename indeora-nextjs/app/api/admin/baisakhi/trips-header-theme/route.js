import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateTripsHeaderTheme(request);
}
