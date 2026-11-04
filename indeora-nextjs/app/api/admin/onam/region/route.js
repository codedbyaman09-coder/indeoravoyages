import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getRegion();
}

export async function POST(request) {
  return await OnamAdminController.updateRegion(request);
}
