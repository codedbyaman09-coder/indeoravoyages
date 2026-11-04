import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await OnamAdminController.updatePreparerTheme(request);
}
