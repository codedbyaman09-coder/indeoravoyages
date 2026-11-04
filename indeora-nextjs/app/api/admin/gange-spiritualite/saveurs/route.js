import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getSaveurs();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateSaveurs(request);
}
