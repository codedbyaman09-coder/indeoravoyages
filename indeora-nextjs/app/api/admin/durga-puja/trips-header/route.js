import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getTripsHeader();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateTripsHeader(request);
}
