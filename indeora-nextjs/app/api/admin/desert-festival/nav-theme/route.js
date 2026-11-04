import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getNavTheme();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateNavTheme(request);
}
