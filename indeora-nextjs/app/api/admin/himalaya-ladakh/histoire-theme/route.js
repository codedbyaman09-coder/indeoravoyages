import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getHistoireTheme();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateHistoireTheme(request);
}
