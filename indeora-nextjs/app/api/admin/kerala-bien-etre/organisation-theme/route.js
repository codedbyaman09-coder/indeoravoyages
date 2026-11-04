import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getOrganisationTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateOrganisationTheme(request);
}
