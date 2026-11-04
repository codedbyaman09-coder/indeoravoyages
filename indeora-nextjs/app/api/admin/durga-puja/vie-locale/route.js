import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getVieLocale();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateVieLocale(request);
}
