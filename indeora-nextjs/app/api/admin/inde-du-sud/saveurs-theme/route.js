import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getSaveursTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateSaveursTheme(request);
}
