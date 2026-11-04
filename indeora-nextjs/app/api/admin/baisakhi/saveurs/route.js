import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getSaveurs();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateSaveurs(request);
}
