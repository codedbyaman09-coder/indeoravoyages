import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getCta();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateCta(request);
}
