import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getLieux();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateLieux(request);
}
