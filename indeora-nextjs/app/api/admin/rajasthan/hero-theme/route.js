import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getHeroTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateHeroTheme(request);
}
