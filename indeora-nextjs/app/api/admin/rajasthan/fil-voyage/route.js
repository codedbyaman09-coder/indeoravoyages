import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getFilVoyage();
}

export async function POST(request) {
  return await RajasthanAdminController.updateFilVoyage(request);
}
