import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await OnamAdminController.updateGeographieTheme(request);
}
