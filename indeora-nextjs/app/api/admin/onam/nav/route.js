import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getNav();
}

export async function POST(request) {
  return await OnamAdminController.updateNav(request);
}
