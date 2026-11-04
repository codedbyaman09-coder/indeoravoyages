import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateVieLocaleTheme(request);
}
