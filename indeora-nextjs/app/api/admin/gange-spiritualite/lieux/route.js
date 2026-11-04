import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getLieux();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateLieux(request);
}
