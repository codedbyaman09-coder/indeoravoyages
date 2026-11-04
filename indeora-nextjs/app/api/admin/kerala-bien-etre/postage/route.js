import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getPostage();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updatePostage(request);
}
