import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getHistoire();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateHistoire(request);
}
