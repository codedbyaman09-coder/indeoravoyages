import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getFaqTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateFaqTheme(request);
}
