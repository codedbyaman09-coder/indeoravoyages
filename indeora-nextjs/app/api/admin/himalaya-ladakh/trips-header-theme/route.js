import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateTripsHeaderTheme(request);
}
