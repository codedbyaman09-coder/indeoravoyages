import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getHighlights();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateHighlights(request);
}
