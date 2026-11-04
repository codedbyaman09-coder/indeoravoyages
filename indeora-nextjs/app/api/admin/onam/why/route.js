import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getWhy();
}

export async function POST(request) {
  return await OnamAdminController.updateWhy(request);
}
