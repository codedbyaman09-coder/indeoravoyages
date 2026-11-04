import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getWhyTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateWhyTheme(request);
}
