import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getPostage();
}

export async function POST(request) {
  return await RajasthanAdminController.updatePostage(request);
}
