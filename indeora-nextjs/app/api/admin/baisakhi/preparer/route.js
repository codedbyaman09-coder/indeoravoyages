import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getPreparer();
}

export async function POST(request) {
  return await BaisakhiAdminController.updatePreparer(request);
}
