import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getGeographie();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateGeographie(request);
}
