import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getCtaTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateCtaTheme(request);
}
