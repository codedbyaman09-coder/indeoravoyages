import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateGeographieTheme(request);
}
