import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getPostage();
}

export async function POST(request) {
  return await YogaDayAdminController.updatePostage(request);
}
