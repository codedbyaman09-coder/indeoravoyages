import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateGeographieTheme(request);
}
