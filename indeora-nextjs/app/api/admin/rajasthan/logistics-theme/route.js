import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getLogisticsTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateLogisticsTheme(request);
}
