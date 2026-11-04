import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getWhy();
}

export async function POST(request) {
  return await YogaDayAdminController.updateWhy(request);
}
