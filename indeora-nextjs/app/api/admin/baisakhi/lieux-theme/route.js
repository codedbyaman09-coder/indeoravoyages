import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateLieuxTheme(request);
}
