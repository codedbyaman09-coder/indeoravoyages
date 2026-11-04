import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getHistoire();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateHistoire(request);
}
