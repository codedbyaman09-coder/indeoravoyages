import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getCardsTheme();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateCardsTheme(request);
}
