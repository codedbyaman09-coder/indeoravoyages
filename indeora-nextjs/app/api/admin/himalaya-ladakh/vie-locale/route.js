import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getVieLocale();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateVieLocale(request);
}
