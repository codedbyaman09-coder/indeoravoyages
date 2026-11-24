import { SaveursIndeAdminController } from '../../../../backend/controllers/saveurs-inde.js';

export async function GET() {
  return SaveursIndeAdminController.getAll();
}

