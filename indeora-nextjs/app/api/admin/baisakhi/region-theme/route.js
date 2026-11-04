import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getRegionTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateRegionTheme(request);
}
