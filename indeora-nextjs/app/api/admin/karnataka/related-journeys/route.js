import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getRelatedJourneys();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateRelatedJourneys(request);
}
