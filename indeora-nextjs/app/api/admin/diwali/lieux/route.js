import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getLieux();
}

export async function POST(request) {
  return await DiwaliAdminController.updateLieux(request);
}
