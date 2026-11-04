import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getGuideIntroTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateGuideIntroTheme(request);
}

