import { SaveursIndeAdminController } from '../../../../../backend/controllers/saveurs-inde.js';

export async function GET() {
  return SaveursIndeAdminController.getCta();
}

export async function POST(request) {
  return SaveursIndeAdminController.updateCta(request);
}

