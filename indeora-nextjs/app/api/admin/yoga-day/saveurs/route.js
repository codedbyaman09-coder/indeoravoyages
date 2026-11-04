import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getSaveurs();
}

export async function POST(request) {
  return await YogaDayAdminController.updateSaveurs(request);
}
