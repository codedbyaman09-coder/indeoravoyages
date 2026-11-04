import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateVieLocaleTheme(request);
}
