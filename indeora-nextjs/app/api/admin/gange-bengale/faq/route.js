import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getFaq();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateFaq(request);
}
