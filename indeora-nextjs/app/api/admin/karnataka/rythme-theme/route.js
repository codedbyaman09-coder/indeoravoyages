import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getRythmeTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateRythmeTheme(request);
}
