import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getCta();
}

export async function POST(request) {
  return await DiwaliAdminController.updateCta(request);
}
