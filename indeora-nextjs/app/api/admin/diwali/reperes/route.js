import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getReperes();
}

export async function POST(request) {
  return await DiwaliAdminController.updateReperes(request);
}
