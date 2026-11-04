import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await AProposAdminController.updateVieLocaleTheme(request);
}
