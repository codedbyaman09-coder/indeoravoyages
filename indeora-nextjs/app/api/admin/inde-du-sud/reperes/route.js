import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getReperes();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateReperes(request);
}
