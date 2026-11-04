import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getRegionTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateRegionTheme(request);
}
