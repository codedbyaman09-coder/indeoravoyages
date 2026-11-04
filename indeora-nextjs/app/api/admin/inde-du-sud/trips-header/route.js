import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getTripsHeader();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateTripsHeader(request);
}
