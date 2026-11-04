import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getReadingAdvice();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateReadingAdvice(request);
}

