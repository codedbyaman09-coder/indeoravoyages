import { DesertFestivalAdminController } from '../../../../../backend/controllers/desertFestivalController.js';

export async function GET() {
  return await DesertFestivalAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await DesertFestivalAdminController.updateHistoireTheme(request);
}
