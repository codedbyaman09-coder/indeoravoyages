import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getWhyTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateWhyTheme(request);
}
