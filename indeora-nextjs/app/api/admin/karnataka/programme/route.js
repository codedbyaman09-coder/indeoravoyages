import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getProgramme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateProgramme(request);
}
