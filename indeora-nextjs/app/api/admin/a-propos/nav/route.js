import { AProposAdminController } from '../../../../../backend/controllers/aProposController.js';

export async function GET() {
  return await AProposAdminController.getNav();
}

export async function POST(request) {
  return await AProposAdminController.updateNav(request);
}
