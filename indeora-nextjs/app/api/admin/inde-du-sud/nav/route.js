import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getNav();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateNav(request);
}
