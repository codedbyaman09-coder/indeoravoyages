import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getLieux();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateLieux(request);
}
