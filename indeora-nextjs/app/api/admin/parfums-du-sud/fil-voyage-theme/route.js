import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getFilVoyageTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateFilVoyageTheme(request);
}
