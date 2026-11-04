import { YogaDayAdminController } from '../../../../../backend/controllers/yogaDayController.js';

export async function GET() {
  return await YogaDayAdminController.getCards();
}

export async function POST(request) {
  return await YogaDayAdminController.updateCards(request);
}
