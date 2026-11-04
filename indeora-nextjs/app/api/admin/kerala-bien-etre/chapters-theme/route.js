import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getChaptersTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateChaptersTheme(request);
}
