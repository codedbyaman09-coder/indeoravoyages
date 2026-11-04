import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getRegion();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateRegion(request);
}
