import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getProgramme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateProgramme(request);
}
