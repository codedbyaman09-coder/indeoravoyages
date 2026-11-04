import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getChapters();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateChapters(request);
}
