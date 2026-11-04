import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getWhyIndeoraTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateWhyIndeoraTheme(request);
}
