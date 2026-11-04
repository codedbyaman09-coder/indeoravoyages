import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getChaptersTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateChaptersTheme(request);
}
