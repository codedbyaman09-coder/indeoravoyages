import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getHighlightsTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateHighlightsTheme(request);
}
