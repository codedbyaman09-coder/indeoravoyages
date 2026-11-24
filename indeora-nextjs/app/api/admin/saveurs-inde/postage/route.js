import { SaveursIndeAdminController } from '../../../../../backend/controllers/saveurs-inde.js';

export async function GET() {
  return SaveursIndeAdminController.getPostage();
}

export async function POST(request) {
  return SaveursIndeAdminController.updatePostage(request);
}

