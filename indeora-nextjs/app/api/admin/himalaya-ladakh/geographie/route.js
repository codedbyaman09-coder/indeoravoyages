import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getGeographie();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateGeographie(request);
}
