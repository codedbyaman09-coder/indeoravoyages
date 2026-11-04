import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getWhy();
}

export async function POST(request) {
  return await DiwaliAdminController.updateWhy(request);
}
