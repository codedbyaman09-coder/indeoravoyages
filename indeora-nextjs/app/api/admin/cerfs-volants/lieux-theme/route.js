import { CerfsVolantsAdminController } from '../../../../../backend/controllers/cerfs-volants.js';

export async function GET() {
  return await CerfsVolantsAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await CerfsVolantsAdminController.updateLieuxTheme(request);
}
