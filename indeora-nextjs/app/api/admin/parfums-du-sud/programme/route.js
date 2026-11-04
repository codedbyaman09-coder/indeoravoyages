import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getProgramme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateProgramme(request);
}
