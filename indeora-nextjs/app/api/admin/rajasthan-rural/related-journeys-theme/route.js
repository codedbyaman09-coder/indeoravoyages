import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getRelatedJourneysTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateRelatedJourneysTheme(request);
}
