import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateHistoireTheme(request);
}
