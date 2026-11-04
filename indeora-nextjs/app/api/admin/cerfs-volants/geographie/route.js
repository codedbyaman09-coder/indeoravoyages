import { CerfsVolantsAdminController } from '../../../../../backend/controllers/cerfs-volants.js';

export async function GET() {
  return await CerfsVolantsAdminController.getGeographie();
}

export async function POST(request) {
  return await CerfsVolantsAdminController.updateGeographie(request);
}
