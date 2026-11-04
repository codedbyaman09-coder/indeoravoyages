import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getVieLocale();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateVieLocale(request);
}
