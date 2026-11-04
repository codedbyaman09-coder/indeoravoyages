import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getLieux();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateLieux(request);
}
