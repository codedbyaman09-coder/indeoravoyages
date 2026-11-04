import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getRegionTheme();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateRegionTheme(request);
}
