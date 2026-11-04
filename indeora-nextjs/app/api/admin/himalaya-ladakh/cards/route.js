import { HimalayaLadakhAdminController } from '../../../../../backend/controllers/himalayaLadakhController.js';

export async function GET() {
  return await HimalayaLadakhAdminController.getCards();
}

export async function POST(request) {
  return await HimalayaLadakhAdminController.updateCards(request);
}
