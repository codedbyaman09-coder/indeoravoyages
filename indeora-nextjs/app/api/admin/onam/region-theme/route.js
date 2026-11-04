import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getRegionTheme();
}

export async function POST(request) {
  return await OnamAdminController.updateRegionTheme(request);
}
