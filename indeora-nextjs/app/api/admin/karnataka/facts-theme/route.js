import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getFactsTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateFactsTheme(request);
}
