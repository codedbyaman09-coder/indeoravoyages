import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getCtaTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateCtaTheme(request);
}
