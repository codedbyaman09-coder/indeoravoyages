import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updatePreparerTheme(request);
}
