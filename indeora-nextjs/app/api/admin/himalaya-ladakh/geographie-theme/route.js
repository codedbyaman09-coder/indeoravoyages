import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateGeographieTheme(request);
}
