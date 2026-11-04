import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getPostageTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updatePostageTheme(request);
}
