import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getLieux();
}

export async function POST(request) {
  return await OnamAdminController.updateLieux(request);
}
