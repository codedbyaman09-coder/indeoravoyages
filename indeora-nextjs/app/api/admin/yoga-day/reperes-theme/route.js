import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getReperesTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateReperesTheme(request);
}
