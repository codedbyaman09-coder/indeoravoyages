import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getCtaTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateCtaTheme(request);
}
