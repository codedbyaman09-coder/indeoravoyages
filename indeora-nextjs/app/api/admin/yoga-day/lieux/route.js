import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getLieux();
}

export async function POST(request) {
  return await YogaDayAdminController.updateLieux(request);
}
