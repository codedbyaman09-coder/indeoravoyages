import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getLogistics();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateLogistics(request);
}
