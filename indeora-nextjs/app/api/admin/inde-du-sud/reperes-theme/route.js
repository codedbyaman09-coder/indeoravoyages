import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getReperesTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateReperesTheme(request);
}
