import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getGuideIntroTheme();
}

export async function POST(request) {
  return await OnamAdminController.updateGuideIntroTheme(request);
}

