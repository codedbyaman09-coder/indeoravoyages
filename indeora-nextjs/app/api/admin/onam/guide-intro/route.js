import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getGuideIntro();
}

export async function POST(request) {
  return await OnamAdminController.updateGuideIntro(request);
}
