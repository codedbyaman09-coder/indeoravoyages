import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getPreparer();
}

export async function POST(request) {
  return await OnamAdminController.updatePreparer(request);
}
