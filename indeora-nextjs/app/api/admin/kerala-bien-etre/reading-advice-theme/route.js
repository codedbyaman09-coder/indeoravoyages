import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getReadingAdviceTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateReadingAdviceTheme(request);
}
