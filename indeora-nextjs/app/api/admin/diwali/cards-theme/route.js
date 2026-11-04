import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getCardsTheme();
}

export async function POST(request) {
  return await DiwaliAdminController.updateCardsTheme(request);
}
