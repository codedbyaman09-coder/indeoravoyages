import { CerfsVolantsAdminController } from '../../../../../backend/controllers/cerfs-volants.js';

export async function GET() {
  return await CerfsVolantsAdminController.getSaveurs();
}

export async function POST(request) {
  return await CerfsVolantsAdminController.updateSaveurs(request);
}
