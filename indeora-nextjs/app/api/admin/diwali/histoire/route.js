import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getHistoire();
}

export async function POST(request) {
  return await DiwaliAdminController.updateHistoire(request);
}
