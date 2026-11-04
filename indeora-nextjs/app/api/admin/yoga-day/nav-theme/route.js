import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getNavTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateNavTheme(request);
}
