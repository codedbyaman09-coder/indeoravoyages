import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getRegionTheme();
}

export async function POST(request) {
  return await AProposAdminController.updateRegionTheme(request);
}
