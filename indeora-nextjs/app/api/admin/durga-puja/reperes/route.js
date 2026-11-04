import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getReperes();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateReperes(request);
}
