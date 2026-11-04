import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateLieuxTheme(request);
}
