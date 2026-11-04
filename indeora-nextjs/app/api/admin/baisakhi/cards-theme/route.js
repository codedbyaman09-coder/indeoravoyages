import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getCardsTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateCardsTheme(request);
}
