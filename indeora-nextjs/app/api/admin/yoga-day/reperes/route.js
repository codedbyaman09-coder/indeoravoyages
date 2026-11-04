import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getReperes();
}

export async function POST(request) {
  return await YogaDayAdminController.updateReperes(request);
}
