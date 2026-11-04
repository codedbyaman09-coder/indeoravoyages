import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getLogistics();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateLogistics(request);
}
