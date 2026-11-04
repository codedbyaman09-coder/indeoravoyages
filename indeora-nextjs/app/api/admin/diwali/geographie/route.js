import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getGeographie();
}

export async function POST(request) {
  return await DiwaliAdminController.updateGeographie(request);
}
