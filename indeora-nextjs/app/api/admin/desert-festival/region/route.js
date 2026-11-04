import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getRegion();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateRegion(request);
}
