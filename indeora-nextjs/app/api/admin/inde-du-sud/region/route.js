import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getRegion();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateRegion(request);
}
