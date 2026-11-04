import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getPostageTheme();
}

export async function POST(request) {
  return await OnamAdminController.updatePostageTheme(request);
}
