import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateVieLocaleTheme(request);
}
