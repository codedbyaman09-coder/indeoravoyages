import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getTripsHeader();
}

export async function POST(request) {
  return await OnamAdminController.updateTripsHeader(request);
}
