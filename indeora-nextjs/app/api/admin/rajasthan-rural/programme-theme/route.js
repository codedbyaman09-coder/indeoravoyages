import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getProgrammeTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateProgrammeTheme(request);
}
