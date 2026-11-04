import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getNav();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateNav(request);
}
