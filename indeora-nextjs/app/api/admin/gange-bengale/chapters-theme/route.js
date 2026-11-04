import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getChaptersTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateChaptersTheme(request);
}
