import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getTripsHeader();
}

export async function POST(request) {
  return await PushkarAdminController.updateTripsHeader(request);
}
