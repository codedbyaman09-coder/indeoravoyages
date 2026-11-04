import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getNavTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateNavTheme(request);
}
