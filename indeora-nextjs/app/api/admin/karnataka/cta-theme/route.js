import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getCtaTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateCtaTheme(request);
}
