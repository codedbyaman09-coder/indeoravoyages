import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getSaveurs();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateSaveurs(request);
}
