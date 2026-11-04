import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getWhyTheme();
}

export async function POST(request) {
  return await OnamAdminController.updateWhyTheme(request);
}
