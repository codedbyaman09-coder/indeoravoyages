import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getSaveurs();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateSaveurs(request);
}
