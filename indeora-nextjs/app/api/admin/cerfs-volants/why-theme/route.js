import { CerfsVolantsAdminController } from '../../../../../backend/controllers/cerfs-volants.js';

export async function GET() {
  return await CerfsVolantsAdminController.getWhyTheme();
}

export async function POST(request) {
  return await CerfsVolantsAdminController.updateWhyTheme(request);
}
