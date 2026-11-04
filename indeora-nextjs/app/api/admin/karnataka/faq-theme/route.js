import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getFaqTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateFaqTheme(request);
}
