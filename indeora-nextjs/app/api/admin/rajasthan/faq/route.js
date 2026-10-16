import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getFaq();
}

export async function POST(request) {
  return await RajasthanAdminController.updateFaq(request);
}
