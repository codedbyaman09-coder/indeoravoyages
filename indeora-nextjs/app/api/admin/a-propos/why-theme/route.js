import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getWhyTheme();
}

export async function POST(request) {
  return await AProposAdminController.updateWhyTheme(request);
}
