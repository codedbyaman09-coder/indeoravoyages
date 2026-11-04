import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getNav();
}

export async function POST(request) {
  return await YogaDayAdminController.updateNav(request);
}
