import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getOrganisationTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateOrganisationTheme(request);
}
