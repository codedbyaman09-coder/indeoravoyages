import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getPostage();
}

export async function POST(request) {
  return await OnamAdminController.updatePostage(request);
}
