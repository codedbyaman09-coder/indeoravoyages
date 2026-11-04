import { CerfsVolantsAdminController } from '../../../../../backend/controllers/cerfs-volants.js';

export async function GET() {
  return await CerfsVolantsAdminController.getCards();
}

export async function POST(request) {
  return await CerfsVolantsAdminController.updateCards(request);
}
