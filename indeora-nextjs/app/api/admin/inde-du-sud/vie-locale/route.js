import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getVieLocale();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateVieLocale(request);
}
