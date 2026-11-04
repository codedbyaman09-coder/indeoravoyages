import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getHeroTheme();
}

export async function POST(request) {
  return await OnamAdminController.updateHeroTheme(request);
}
