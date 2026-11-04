import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateLieuxTheme(request);
}
