import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getPreparer();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updatePreparer(request);
}
