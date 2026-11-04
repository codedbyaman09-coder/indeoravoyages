import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getLogisticsTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateLogisticsTheme(request);
}
