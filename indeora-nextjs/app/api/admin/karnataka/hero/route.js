import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getHero();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateHero(request);
}
