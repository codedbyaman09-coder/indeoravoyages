import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getProgrammeTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateProgrammeTheme(request);
}
