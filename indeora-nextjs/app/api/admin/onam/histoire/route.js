import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getHistoire();
}

export async function POST(request) {
  return await OnamAdminController.updateHistoire(request);
}
