import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getPostage();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updatePostage(request);
}
