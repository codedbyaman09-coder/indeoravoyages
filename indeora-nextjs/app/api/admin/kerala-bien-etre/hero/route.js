import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getHero();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateHero(request);
}
