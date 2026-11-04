import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getNavTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateNavTheme(request);
}
