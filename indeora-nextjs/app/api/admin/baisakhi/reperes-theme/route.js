import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getReperesTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateReperesTheme(request);
}
