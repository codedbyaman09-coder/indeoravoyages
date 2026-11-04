import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updatePreparerTheme(request);
}
