import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getGuideIntro();
}

export async function POST(request) {
  return await YogaDayAdminController.updateGuideIntro(request);
}
