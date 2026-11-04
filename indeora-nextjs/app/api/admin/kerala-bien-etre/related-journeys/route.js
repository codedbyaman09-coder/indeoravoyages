import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getRelatedJourneys();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateRelatedJourneys(request);
}
