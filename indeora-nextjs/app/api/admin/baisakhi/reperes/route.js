import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getReperes();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateReperes(request);
}
