import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getHero();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateHero(request);
}
