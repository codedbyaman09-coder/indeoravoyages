import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getPostageTheme();
}

export async function POST(request) {
  return await KarnatakaAdminController.updatePostageTheme(request);
}
