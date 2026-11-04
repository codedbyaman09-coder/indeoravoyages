import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getCta();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateCta(request);
}
