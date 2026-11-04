import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getFaqTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateFaqTheme(request);
}
