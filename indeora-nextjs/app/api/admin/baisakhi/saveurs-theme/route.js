import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getSaveursTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateSaveursTheme(request);
}
