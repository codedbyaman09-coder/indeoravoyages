import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getFacts();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateFacts(request);
}
