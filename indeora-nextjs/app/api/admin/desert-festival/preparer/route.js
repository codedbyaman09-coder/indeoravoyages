import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getPreparer();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updatePreparer(request);
}
