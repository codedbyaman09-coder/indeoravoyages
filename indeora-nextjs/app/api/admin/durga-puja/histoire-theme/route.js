import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateHistoireTheme(request);
}
