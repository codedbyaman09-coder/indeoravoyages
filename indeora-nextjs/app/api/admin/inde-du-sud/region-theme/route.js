import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getRegionTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateRegionTheme(request);
}
