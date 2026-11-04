import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getSaveurs();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateSaveurs(request);
}
