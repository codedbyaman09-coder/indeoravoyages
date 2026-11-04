import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getRegionTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateRegionTheme(request);
}
