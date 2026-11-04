import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getFilVoyage();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateFilVoyage(request);
}
