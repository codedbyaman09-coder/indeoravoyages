import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getRythme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateRythme(request);
}
