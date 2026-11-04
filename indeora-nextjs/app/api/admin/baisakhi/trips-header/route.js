import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getTripsHeader();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateTripsHeader(request);
}
