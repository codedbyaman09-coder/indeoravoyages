import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateGeographieTheme(request);
}
