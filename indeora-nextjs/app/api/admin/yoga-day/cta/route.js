import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getCta();
}

export async function POST(request) {
  return await YogaDayAdminController.updateCta(request);
}
