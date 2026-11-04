import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getReperes();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateReperes(request);
}
