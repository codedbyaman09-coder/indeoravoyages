import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getGuideIntroTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateGuideIntroTheme(request);
}

