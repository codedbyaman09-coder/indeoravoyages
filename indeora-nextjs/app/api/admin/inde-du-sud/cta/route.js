import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getCta();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateCta(request);
}
