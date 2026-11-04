import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getPostageTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updatePostageTheme(request);
}
