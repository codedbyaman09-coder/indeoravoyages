import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getFilVoyage();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateFilVoyage(request);
}
