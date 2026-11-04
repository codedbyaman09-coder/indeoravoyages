import { OnamAdminController } from '../../../../../backend/controllers/onamController.js';

export async function GET() {
  return await OnamAdminController.getGeographie();
}

export async function POST(request) {
  return await OnamAdminController.updateGeographie(request);
}
