import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getGuideIntro();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateGuideIntro(request);
}
