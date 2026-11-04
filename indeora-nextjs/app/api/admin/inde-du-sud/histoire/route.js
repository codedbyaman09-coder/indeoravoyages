import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getHistoire();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateHistoire(request);
}
