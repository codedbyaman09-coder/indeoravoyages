import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getHeroTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateHeroTheme(request);
}
