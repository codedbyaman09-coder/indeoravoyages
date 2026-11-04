import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getNavTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateNavTheme(request);
}
