import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getCta();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateCta(request);
}
