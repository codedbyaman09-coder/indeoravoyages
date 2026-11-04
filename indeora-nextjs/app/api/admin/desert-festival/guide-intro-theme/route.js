import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getGuideIntroTheme();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateGuideIntroTheme(request);
}
