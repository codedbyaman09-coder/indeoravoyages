import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await AProposAdminController.updateLieuxTheme(request);
}
