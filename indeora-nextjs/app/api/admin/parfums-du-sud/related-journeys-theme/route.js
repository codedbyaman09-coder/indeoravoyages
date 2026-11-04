import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getRelatedJourneysTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateRelatedJourneysTheme(request);
}
