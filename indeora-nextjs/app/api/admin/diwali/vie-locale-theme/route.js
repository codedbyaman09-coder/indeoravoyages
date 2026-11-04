import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateVieLocaleTheme(request);
}
