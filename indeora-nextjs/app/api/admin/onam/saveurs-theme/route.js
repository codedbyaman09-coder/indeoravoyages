import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getSaveursTheme();
}

export async function POST(request) {
  return await OnamAdminController.updateSaveursTheme(request);
}
