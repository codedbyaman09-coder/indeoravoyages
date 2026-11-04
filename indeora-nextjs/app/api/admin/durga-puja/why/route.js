import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getWhy();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateWhy(request);
}
