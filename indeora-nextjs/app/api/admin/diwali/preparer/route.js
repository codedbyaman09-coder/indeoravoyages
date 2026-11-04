import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getPreparer();
}

export async function POST(request) {
  return await DiwaliAdminController.updatePreparer(request);
}
