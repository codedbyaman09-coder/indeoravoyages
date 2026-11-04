import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updatePreparerTheme(request);
}
