import { CerfsVolantsAdminController } from '../../../../../backend/controllers/cerfs-volants.js';

export async function GET() {
  return await CerfsVolantsAdminController.getWhy();
}

export async function POST(request) {
  return await CerfsVolantsAdminController.updateWhy(request);
}
