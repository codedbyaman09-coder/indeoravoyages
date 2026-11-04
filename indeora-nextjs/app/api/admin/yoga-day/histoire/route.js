import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getHistoire();
}

export async function POST(request) {
  return await YogaDayAdminController.updateHistoire(request);
}
