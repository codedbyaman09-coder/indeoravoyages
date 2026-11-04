import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getRegion();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateRegion(request);
}
