import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getHeroTheme();
}

export async function POST(request) {
  return await AProposAdminController.updateHeroTheme(request);
}
