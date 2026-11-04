import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getRelatedJourneysTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateRelatedJourneysTheme(request);
}
