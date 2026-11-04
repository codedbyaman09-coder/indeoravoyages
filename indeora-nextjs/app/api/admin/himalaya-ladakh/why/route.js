import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getWhy();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateWhy(request);
}
