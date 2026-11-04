import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getChaptersTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateChaptersTheme(request);
}
