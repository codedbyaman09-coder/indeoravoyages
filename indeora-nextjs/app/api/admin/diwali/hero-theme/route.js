import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getHeroTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateHeroTheme(request);
}
