import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getCards();
}

export async function POST(request) {
  return await PushkarAdminController.updateCards(request);
}
