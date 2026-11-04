import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getProgramme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateProgramme(request);
}
