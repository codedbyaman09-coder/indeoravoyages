import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getWhy();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateWhy(request);
}
