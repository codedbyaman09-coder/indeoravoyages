import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getReadingAdviceTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateReadingAdviceTheme(request);
}
