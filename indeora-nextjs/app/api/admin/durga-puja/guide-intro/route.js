import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getGuideIntro();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateGuideIntro(request);
}
