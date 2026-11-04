import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await OnamAdminController.updateTripsHeaderTheme(request);
}
