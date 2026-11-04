import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getFilVoyageTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateFilVoyageTheme(request);
}
