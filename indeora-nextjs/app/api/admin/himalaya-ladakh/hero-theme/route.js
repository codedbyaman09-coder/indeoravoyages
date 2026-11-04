import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getHeroTheme();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateHeroTheme(request);
}
