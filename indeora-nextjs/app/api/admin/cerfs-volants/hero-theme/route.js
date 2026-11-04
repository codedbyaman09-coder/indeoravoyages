import { CerfsVolantsAdminController } from '../../../../../backend/controllers/cerfs-volants.js';

export async function GET() {
  return await CerfsVolantsAdminController.getHeroTheme();
}

export async function POST(request) {
  return await CerfsVolantsAdminController.updateHeroTheme(request);
}
