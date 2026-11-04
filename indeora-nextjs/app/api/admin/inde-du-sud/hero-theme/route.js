import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getHeroTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateHeroTheme(request);
}
