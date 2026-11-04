import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateTripsHeaderTheme(request);
}
