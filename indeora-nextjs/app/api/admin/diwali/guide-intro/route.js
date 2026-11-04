import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getGuideIntro();
}

export async function POST(request) {
  return await DiwaliAdminController.updateGuideIntro(request);
}
