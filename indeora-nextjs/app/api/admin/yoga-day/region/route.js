import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getRegion();
}

export async function POST(request) {
  return await YogaDayAdminController.updateRegion(request);
}
