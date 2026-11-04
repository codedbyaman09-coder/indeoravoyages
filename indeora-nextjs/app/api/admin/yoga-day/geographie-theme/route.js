import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateGeographieTheme(request);
}
