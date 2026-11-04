import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateGeographieTheme(request);
}
