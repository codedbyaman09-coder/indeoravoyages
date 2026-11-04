import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getRegionTheme();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateRegionTheme(request);
}
