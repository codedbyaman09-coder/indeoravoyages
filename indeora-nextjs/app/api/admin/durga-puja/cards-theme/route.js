import { DurgaPujaAdminController } from '../../../../../backend/controllers/durgaPujaController.js';

export async function GET() {
  return await DurgaPujaAdminController.getCardsTheme();
}

export async function POST(request) {
  return await DurgaPujaAdminController.updateCardsTheme(request);
}
