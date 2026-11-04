import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getGeographie();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateGeographie(request);
}
