import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getCards();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateCards(request);
}
