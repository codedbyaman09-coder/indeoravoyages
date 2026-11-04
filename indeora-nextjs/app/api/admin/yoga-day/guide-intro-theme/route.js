import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getGuideIntroTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateGuideIntroTheme(request);
}

