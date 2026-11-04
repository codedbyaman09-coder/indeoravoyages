import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await OnamAdminController.updateLieuxTheme(request);
}
