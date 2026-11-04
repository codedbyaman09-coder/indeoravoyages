import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getTripsHeaderTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateTripsHeaderTheme(request);
}
