import { KeralaBienEtreAdminController } from '../../../../../backend/controllers/keralaBienEtreController.js';

export async function GET() {
  return await KeralaBienEtreAdminController.getLogisticsTheme();
}

export async function POST(request) {
  return await KeralaBienEtreAdminController.updateLogisticsTheme(request);
}
