import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateVieLocaleTheme(request);
}
