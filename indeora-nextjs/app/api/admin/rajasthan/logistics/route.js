import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getLogistics();
}

export async function POST(request) {
  return await RajasthanAdminController.updateLogistics(request);
}
