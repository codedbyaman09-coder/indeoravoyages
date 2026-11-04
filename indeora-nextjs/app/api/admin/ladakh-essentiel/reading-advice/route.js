import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getReadingAdvice();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateReadingAdvice(request);
}

