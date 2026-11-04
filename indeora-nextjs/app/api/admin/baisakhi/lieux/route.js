import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getLieux();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateLieux(request);
}
