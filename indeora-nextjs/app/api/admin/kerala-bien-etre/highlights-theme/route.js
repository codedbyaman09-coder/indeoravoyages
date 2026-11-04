import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getHighlightsTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateHighlightsTheme(request);
}
