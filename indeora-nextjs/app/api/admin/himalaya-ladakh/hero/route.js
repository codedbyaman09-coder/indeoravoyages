import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getHero();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateHero(request);
}
