import { KarnatakaAdminController } from '../../../../../backend/controllers/karnatakaController.js';

export async function GET() {
  return await KarnatakaAdminController.getPostage();
}

export async function POST(request) {
  return await KarnatakaAdminController.updatePostage(request);
}
