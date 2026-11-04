import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getWhyTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateWhyTheme(request);
}
