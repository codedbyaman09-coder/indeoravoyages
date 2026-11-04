import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateGeographieTheme(request);
}
