import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await AProposAdminController.updatePreparerTheme(request);
}
