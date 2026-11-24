import { SaveursIndeAdminController } from '../../../../../backend/controllers/saveurs-inde.js';

export async function GET() {
  return SaveursIndeAdminController.getWhy();
}

export async function POST(request) {
  return SaveursIndeAdminController.updateWhy(request);
}

