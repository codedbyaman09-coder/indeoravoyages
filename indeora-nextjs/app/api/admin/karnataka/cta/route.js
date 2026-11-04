import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getCta();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateCta(request);
}
