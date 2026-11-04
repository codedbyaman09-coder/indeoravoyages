import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getRegionTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateRegionTheme(request);
}
