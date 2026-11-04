import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getProgrammeTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateProgrammeTheme(request);
}
