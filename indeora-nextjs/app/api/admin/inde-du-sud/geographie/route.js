import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getGeographie();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateGeographie(request);
}
