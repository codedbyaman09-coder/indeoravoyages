import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getProgrammeTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateProgrammeTheme(request);
}
