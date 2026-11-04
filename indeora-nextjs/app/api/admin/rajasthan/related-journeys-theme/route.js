import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getRelatedJourneysTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateRelatedJourneysTheme(request);
}
