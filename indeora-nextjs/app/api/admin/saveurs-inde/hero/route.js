import { SaveursIndeAdminController } from '../../../../../backend/controllers/saveurs-inde.js';

export async function GET() {
  return SaveursIndeAdminController.getHero();
}

export async function POST(request) {
  return SaveursIndeAdminController.updateHero(request);
}

