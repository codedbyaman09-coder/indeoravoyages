import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getWhyIndeoraTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateWhyIndeoraTheme(request);
}
