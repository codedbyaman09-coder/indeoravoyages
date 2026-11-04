import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getVieLocale();
}

export async function POST(request) {
  return await DiwaliAdminController.updateVieLocale(request);
}
