import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getFilVoyage();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateFilVoyage(request);
}
