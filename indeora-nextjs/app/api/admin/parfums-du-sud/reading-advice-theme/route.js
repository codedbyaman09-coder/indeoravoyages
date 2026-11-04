import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getReadingAdviceTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateReadingAdviceTheme(request);
}
