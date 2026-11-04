import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getFactsTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateFactsTheme(request);
}
