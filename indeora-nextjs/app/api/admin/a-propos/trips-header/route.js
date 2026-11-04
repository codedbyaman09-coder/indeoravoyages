import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getTripsHeader();
}

export async function POST(request) {
  return await AProposAdminController.updateTripsHeader(request);
}
