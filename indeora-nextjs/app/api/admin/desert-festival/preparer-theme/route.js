import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updatePreparerTheme(request);
}
