import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getHero();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateHero(request);
}
