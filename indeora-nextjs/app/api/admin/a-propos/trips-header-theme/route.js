import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await AProposAdminController.updateTripsHeaderTheme(request);
}
