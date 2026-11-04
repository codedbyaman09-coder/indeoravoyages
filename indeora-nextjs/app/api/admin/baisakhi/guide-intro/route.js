import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getGuideIntro();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateGuideIntro(request);
}
