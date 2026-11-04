import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getReperes();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateReperes(request);
}
