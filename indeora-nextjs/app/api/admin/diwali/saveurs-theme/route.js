import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getSaveursTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateSaveursTheme(request);
}
