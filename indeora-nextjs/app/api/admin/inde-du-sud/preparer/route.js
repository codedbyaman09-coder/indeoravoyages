import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getPreparer();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updatePreparer(request);
}
