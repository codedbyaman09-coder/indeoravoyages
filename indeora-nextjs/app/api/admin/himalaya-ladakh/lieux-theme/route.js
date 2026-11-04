import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateLieuxTheme(request);
}
