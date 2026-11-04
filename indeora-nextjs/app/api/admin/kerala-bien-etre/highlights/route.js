import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getHighlights();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateHighlights(request);
}
