import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getWhy();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateWhy(request);
}
