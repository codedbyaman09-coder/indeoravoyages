import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getVieLocale();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateVieLocale(request);
}
