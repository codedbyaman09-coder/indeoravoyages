import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getWhyTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateWhyTheme(request);
}
