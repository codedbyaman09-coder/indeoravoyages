import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getCtaTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateCtaTheme(request);
}
