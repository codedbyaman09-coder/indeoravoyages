import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateHistoireTheme(request);
}
