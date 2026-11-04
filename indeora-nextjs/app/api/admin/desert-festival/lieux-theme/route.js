import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateLieuxTheme(request);
}
