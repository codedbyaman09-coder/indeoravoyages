import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getSaveursTheme();
}

export async function POST(request) {
  return await AProposAdminController.updateSaveursTheme(request);
}
