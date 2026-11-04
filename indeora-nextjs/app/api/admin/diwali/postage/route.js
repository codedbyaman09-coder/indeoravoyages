import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getPostage();
}

export async function POST(request) {
  return await DiwaliAdminController.updatePostage(request);
}
