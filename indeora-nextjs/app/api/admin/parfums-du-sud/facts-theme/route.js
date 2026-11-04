import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getFactsTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateFactsTheme(request);
}
