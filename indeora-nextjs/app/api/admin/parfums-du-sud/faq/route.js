import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getFaq();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateFaq(request);
}
