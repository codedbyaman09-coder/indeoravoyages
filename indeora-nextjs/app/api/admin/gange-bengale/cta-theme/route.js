import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getCtaTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateCtaTheme(request);
}
