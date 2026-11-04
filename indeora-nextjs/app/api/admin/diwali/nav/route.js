import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getNav();
}

export async function POST(request) {
  return await DiwaliAdminController.updateNav(request);
}
