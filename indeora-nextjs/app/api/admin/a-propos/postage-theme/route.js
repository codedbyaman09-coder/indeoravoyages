import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getPostageTheme();
}

export async function POST(request) {
  return await AProposAdminController.updatePostageTheme(request);
}
