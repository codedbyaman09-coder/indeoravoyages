import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getCardsTheme();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateCardsTheme(request);
}
