import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getNav();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateNav(request);
}
