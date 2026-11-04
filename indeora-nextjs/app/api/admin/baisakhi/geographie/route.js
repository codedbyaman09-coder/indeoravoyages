import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getGeographie();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateGeographie(request);
}
