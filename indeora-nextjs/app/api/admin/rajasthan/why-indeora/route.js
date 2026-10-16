import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getWhyIndeora();
}

export async function POST(request) {
  return await RajasthanAdminController.updateWhyIndeora(request);
}
