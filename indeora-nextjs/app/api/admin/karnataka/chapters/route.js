import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getChapters();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateChapters(request);
}
