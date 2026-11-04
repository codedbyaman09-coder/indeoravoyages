import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getReadingAdvice();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateReadingAdvice(request);
}

