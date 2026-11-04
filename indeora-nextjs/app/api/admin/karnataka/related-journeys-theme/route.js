import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getRelatedJourneysTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateRelatedJourneysTheme(request);
}
