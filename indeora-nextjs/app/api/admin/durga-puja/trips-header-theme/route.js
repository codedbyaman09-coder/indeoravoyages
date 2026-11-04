import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateTripsHeaderTheme(request);
}
