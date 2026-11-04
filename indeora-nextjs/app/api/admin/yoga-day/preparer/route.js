import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getPreparer();
}

export async function POST(request) {
  return await YogaDayAdminController.updatePreparer(request);
}
