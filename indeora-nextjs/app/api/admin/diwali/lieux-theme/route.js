import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateLieuxTheme(request);
}
