import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getReadingAdvice();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateReadingAdvice(request);
}

