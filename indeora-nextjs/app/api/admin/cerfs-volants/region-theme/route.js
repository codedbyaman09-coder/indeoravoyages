import { CerfsVolantsAdminController } from '../../../../../backend/controllers/cerfs-volants.js';

export async function GET() {
  return await CerfsVolantsAdminController.getRegionTheme();
}

export async function POST(request) {
  return await CerfsVolantsAdminController.updateRegionTheme(request);
}
