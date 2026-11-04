import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateTripsHeaderTheme(request);
}
