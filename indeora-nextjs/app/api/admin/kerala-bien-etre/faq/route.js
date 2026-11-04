import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getFaq();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateFaq(request);
}
