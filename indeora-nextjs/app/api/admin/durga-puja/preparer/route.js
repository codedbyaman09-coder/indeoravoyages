import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getPreparer();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updatePreparer(request);
}
