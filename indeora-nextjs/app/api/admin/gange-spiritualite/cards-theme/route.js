import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getCardsTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateCardsTheme(request);
}
