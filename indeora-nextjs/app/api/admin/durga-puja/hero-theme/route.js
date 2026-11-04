import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getHeroTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateHeroTheme(request);
}
