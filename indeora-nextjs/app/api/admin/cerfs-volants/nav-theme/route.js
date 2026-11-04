import { CerfsVolantsAdminController } from '../../../../../backend/controllers/cerfs-volants.js';

export async function GET() {
  return await CerfsVolantsAdminController.getNavTheme();
}

export async function POST(request) {
  return await CerfsVolantsAdminController.updateNavTheme(request);
}
