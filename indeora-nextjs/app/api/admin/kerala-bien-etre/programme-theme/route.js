import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getProgrammeTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateProgrammeTheme(request);
}
