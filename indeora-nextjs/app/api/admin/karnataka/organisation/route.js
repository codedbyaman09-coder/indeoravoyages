import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getOrganisation();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateOrganisation(request);
}
