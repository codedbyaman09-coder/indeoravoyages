import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getHeroTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateHeroTheme(request);
}
