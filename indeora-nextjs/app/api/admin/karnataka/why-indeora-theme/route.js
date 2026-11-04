import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getWhyIndeoraTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updateWhyIndeoraTheme(request);
}
