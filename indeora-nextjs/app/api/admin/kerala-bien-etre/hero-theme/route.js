import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getHeroTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateHeroTheme(request);
}
