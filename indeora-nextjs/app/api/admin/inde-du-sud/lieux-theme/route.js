import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateLieuxTheme(request);
}
