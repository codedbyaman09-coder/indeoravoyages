import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getPostageTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updatePostageTheme(request);
}
