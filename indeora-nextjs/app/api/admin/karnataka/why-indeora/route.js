import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getWhyIndeora();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateWhyIndeora(request);
}
