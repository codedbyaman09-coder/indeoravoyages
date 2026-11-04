import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getWhyTheme();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateWhyTheme(request);
}
