import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getWhyTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateWhyTheme(request);
}
