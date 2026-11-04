import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getTripsHeader();
}

export async function POST(request) {
  return await DiwaliAdminController.updateTripsHeader(request);
}
