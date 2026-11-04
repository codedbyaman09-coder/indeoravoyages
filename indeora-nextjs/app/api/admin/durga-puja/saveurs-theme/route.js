import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getSaveursTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateSaveursTheme(request);
}
