import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getCtaTheme();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateCtaTheme(request);
}
