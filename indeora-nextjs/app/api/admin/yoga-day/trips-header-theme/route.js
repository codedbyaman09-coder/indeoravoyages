import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await YogaDayAdminController.updateTripsHeaderTheme(request);
}
