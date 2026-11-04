import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getHeroTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateHeroTheme(request);
}
