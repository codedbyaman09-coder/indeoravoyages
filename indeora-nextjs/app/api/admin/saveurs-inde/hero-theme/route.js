import { SaveursIndeAdminController } from '../../../../../backend/controllers/saveurs-inde.js';

export async function GET() {
  return SaveursIndeAdminController.getHeroTheme();
}

export async function POST(request) {
  return SaveursIndeAdminController.updateHeroTheme(request);
}

