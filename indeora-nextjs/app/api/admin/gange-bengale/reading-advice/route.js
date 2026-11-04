import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getReadingAdvice();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateReadingAdvice(request);
}

