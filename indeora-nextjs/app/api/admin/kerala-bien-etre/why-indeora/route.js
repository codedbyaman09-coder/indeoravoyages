import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getWhyIndeora();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateWhyIndeora(request);
}
