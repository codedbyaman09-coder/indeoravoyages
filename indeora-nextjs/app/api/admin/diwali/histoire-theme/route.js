import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateHistoireTheme(request);
}
