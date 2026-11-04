import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getHero();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateHero(request);
}
