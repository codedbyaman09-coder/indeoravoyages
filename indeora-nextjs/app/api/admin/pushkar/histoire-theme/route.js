import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateHistoireTheme(request);
}
