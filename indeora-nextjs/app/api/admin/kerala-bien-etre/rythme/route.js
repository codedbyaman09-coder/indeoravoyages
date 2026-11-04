import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getRythme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateRythme(request);
}
