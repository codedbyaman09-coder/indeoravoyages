import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getCta();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateCta(request);
}
