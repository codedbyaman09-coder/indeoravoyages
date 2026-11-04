import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getRythmeTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateRythmeTheme(request);
}
