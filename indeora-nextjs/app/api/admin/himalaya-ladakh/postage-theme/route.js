import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getPostageTheme();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updatePostageTheme(request);
}
