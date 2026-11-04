import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getSaveurs();
}

export async function POST(request) {
  return await DiwaliAdminController.updateSaveurs(request);
}
